import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1120, height: 740 } });
for (const level of [0, 1]) {
  test(
    "Ashwing LOD" + level + (level ? " retry" : " travel and lighting"),
    async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      if (level)
        await page.route(
          "**/ashwing-lod1.glb",
          (r) => r.fulfill({ status: 503 }),
          { times: 1 },
        );
      await page.goto("/?benchmark&lod=" + level);
      if (level) await page.getByText("Retry").click();
      await page.getByText("Neutral light").waitFor({ timeout: 60000 });
      const canvas = page.locator("canvas");
      const profile = () =>
        canvas.evaluate((el) => JSON.parse(el.dataset.profile || "{}"));
      const shot = async (name: string, x: number, z: number, lit = true) => {
        await expect
          .poll(
            async () => {
              const p = await profile();
              return (
                p.frames >= 90 &&
                Math.abs(p.x - x) < 0.003 &&
                Math.abs(p.z - z) < 0.003 &&
                p.lit === lit
              );
            },
            { timeout: 30000 },
          )
          .toBe(true);
        const p = await profile();
        expect(p.triangles).toBe(level ? 35294 : 104710);
        console.log(name, JSON.stringify(p));
        await page.screenshot({
          path: "reviews/stage-02/browser-" + name + ".jpg",
          quality: 94,
        });
      };
      await page.mouse.move(500, 350);
      await shot(level ? "lod1" : "far", 0, 7.9);
      console.log(
        await canvas.evaluate((c) => {
          const gl = (c as HTMLCanvasElement).getContext("webgl2")!;
          const ext = gl.getExtension("WEBGL_debug_renderer_info");
          return JSON.stringify({
            gpu: ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
            agent: navigator.userAgent,
            model: performance
              .getEntriesByType("resource")
              .filter((e) => e.name.includes("ashwing"))
              .map((e) => [
                e.duration,
                (e as PerformanceResourceTiming).transferSize,
              ]),
          });
        }),
      );
      if (!level) {
        const wheel = (x: number, y: number) => page.mouse.wheel(x, y);
        await wheel(0, 400);
        await shot("mid", 0, 5.82);
        await page.keyboard.down("Shift");
        await wheel(0, -400);
        await page.keyboard.up("Shift");
        await shot("left", -2.56, 5.82);
        await wheel(400, 0);
        await wheel(400, 0);
        await shot("right", 2.56, 5.82);
        await page.getByText("Neutral light").click();
        await shot("effects-off", 2.56, 5.82, false);
        await page.getByText("Lantern light").click();
        await page.mouse.move(500, 350);
        await wheel(-400, 0);
        await wheel(0, 400);
        await shot("near", 0, 3.74);
        await wheel(0, 400);
        await shot("door", 0, 2.38);
        for (let i = 0; i < 3; i++) await wheel(0, -400);
        await shot("reverse", 0, 8.45);
        await page.mouse.down();
        await page.mouse.move(500, 520, { steps: 5 });
        await page.mouse.up();
        await expect
          .poll(async () => (await profile()).pitch)
          .toBeCloseTo(-0.425, 2);
        await shot("paving", 0, 8.45);
      }
      expect(errors).toEqual([]);
    },
  );
}
