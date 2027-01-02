import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import { Canvas } from "@react-three/fiber";
import { create } from "zustand";
import { loadCast, type Cast } from "./cast";
import { Travel, junction } from "./route";
import { Cache, districts, load, type District } from "./stream";
import { World, type LoadNotice } from "./world";
import { wind } from "./wind";
import "./style.css";

const cache = new Cache<number[]>();
function useLayout(d: District, enabled: boolean) {
  const [data, set] = useState<number[]>();
  const [error, fail] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const lease = cache.acquire(d.id, (s) => load(d, s));
    lease.promise.then(
      (v) => {
        if (active) set(v);
      },
      () => {
        if (active) fail(true);
      },
    );
    return () => {
      active = false;
      lease.release();
    };
  }, [d, enabled, attempt]);
  return {
    data,
    error,
    again: () => {
      fail(false);
      retry(attempt + 1);
    },
  };
}
const levels = { Low: 0.65, Medium: 1, High: 1.5 };
const useSettings = create(() => ({
  quality: "Medium" as keyof typeof levels,
  reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
}));
function Controls({ travel }: { travel: Travel }) {
  const { quality, reduced } = useSettings();
  const audio = useRef<ReturnType<typeof wind> | null>(null);
  const [on, toggle] = useState(false),
    [volume, change] = useState(0.4),
    [broken, fail] = useState(false);
  useEffect(() => {
    const update = () =>
      audio.current?.volume(on && !document.hidden ? volume : 0);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [on, volume]);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  async function sound() {
    try {
      if (!on) await (audio.current ??= wind(() => travel.distance)).resume();
      toggle(!on);
    } catch {
      fail(true);
    }
  }
  return (
    <aside>
      <button disabled={broken} onClick={sound}>
        {broken ? "Sound unavailable" : on ? "Mute" : "Enable sound"}
      </button>
      <details>
        <summary>Settings</summary>
        <section>
          <small>Mountain wind and cavern reflections</small>
          <label>
            Volume
            <input
              type="range"
              max="1"
              step=".05"
              value={volume}
              onChange={(e) => change(+e.target.value)}
            />
          </label>
          <label>
            Quality
            <select
              value={quality}
              onChange={(e) =>
                useSettings.setState({
                  quality: e.target.value as keyof typeof levels,
                })
              }
            >
              {Object.keys(levels).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label>
            Reduced motion
            <input
              type="checkbox"
              checked={reduced}
              onChange={() => useSettings.setState({ reduced: !reduced })}
            />
          </label>
          <small>
            Scroll to travel. Shift + wheel moves sideways. Alt + wheel raises
            or lowers the camera. Drag to look around. On touch screens, swipe
            sideways to move across or swipe vertically along the right edge to
            change height.
          </small>
        </section>
      </details>
    </aside>
  );
}
function Fallback() {
  return (
    <main>
      <h1>Vesperardor</h1>
      <p>
        3D view unavailable. Enable hardware acceleration and WebGL 2, then
        retry.
      </p>
      <button onClick={() => location.reload()}>Retry</button>
    </main>
  );
}
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}
function App() {
  const [notice, notify] = useState<LoadNotice | null>(null);
  const [travel] = useState(() => new Travel());
  const [intro, showIntro] = useState(
    !new URLSearchParams(location.search).has("gate"),
  );
  const [cast, setCast] = useState<Cast>();
  const [failed, setFailed] = useState(false);
  const [tries, setTries] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    loadCast(controller.signal).then(
      (models) => {
        if (!controller.signal.aborted) setCast(models);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => controller.abort();
  }, [tries]);
  function finish() {
    travel.goal = travel.distance = junction;
    showIntro(false);
  }
  const first = useLayout(districts[0], true),
    next = useLayout(districts[1], !!first.data);
  const [lost, lose] = useState(false);
  const [supported] = useState(() => {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  });
  const { quality, reduced } = useSettings();
  useEffect(() => {
    if (intro && reduced && next.data && cast) {
      travel.goal = travel.distance = junction;
      showIntro(false);
    }
  }, [intro, reduced, next.data, cast, travel]);
  const bad = first.error ? first : next.error ? next : null;
  if (lost || !supported) return <Fallback />;
  return (
    <>
      {first.data && cast && (
        <Canvas
          shadows={quality !== "Low"}
          camera={{ fov: 66, near: 0.08, far: 245 }}
          dpr={Math.min(devicePixelRatio, levels[quality])}
          onCreated={({ gl }) =>
            gl.domElement.addEventListener(
              "webglcontextlost",
              () => lose(true),
              { once: true },
            )
          }
        >
          <World
            notify={notify}
            cast={cast}
            intro={intro}
            finish={finish}
            first={first.data}
            next={next.data}
            travel={travel}
            reduced={reduced}
          />
        </Canvas>
      )}
      <Controls travel={travel} />
      {failed ? (
        <footer role="alert">
          Model loading failed{" "}
          <button
            onClick={() => {
              setFailed(false);
              setTries(tries + 1);
            }}
          >
            Retry
          </button>
        </footer>
      ) : bad ? (
        <footer role="alert">
          Unable to load {first.error ? "entrance" : "Ember Avenue"}.{" "}
          <button onClick={bad.again}>Retry</button>
        </footer>
      ) : !next.data || !cast ? (
        <footer role="status">
          Loading {first.data ? "Ember Avenue" : "entrance"}…
        </footer>
      ) : notice ? (
        notice.retry ? (
          <footer role="alert">
            District model unavailable{" "}
            <button onClick={notice.retry}>Retry</button>
          </footer>
        ) : (
          <footer role="status">Loading nearby district…</footer>
        )
      ) : intro ? (
        <button className="skip" onClick={finish}>
          Skip intro
        </button>
      ) : (
        <footer className="hint">
          <span className="desktop">
            Scroll to travel · Shift + wheel to move sideways
            <br />
            Alt + wheel for height · Drag to look around
          </span>
          <span className="mobile">
            Swipe to travel or move sideways
            <br />
            Swipe up or down at the right edge for height
          </span>
        </footer>
      )}
    </>
  );
}
const Benchmark = lazy(() => import("./benchmark"));
const Actors = lazy(() => import("./actors"));
const params = new URLSearchParams(location.search);
createRoot(document.getElementById("root")!).render(
  <Boundary>
    {params.has("varkhen") || params.has("citizens") ? (
      <Suspense fallback={null}>
        <Actors />
      </Suspense>
    ) : params.has("benchmark") ? (
      <Suspense
        fallback={<footer role="status">Loading material study…</footer>}
      >
        <Benchmark />
      </Suspense>
    ) : (
      <App />
    )}
  </Boundary>,
);
