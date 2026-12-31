import { test, expect, type Page } from "@playwright/test";
const profile = (page: Page) =>
  page
    .locator("canvas")
    .evaluate((el) => JSON.parse(el.dataset.profile || "{}"));
async function at(page: Page, d: number, x = 0) {
  await expect
    .poll(async () => {
      const p = await profile(page);
      return [
        Math.round(p.d * 1000) / 1000,
        Math.round(p.x * 1000) / 1000 || 0,
      ];
    })
    .toEqual([d, x]);
}
async function scroll(page: Page, n: number) {
  for (let i = 0; i < Math.abs(n); i++)
    await page.mouse.wheel(0, 400 * Math.sign(n));
}
test("threshold study", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text());
  });
  await page.goto("/");
  await page.getByText("Skip intro").waitFor();
  const shot = async (name: string) =>
    page.screenshot({ path: "docs/review/" + name + ".jpg", quality: 88 });
  const afterSecond = async (n: number) =>
    expect
      .poll(async () => (await profile(page)).seconds, { timeout: 30000 })
      .toBeGreaterThan(n);
  await afterSecond(2);
  await shot("approach");
  await page.mouse.move(400, 300);
  await page.mouse.wheel(400, 0);
  expect((await profile(page)).intro).toBe(true);
  await afterSecond(5.5);
  await shot("court");
  await afterSecond(14);
  await shot("opening");
  expect((await profile(page)).cityVisible).toBe(false);
  await afterSecond(22);
  await shot("descent");
  await afterSecond(27);
  await at(page, 64);
  await shot("overlook");
  await page.keyboard.down("Shift");
  await page.mouse.wheel(0, -350);
  await page.keyboard.up("Shift");
  await at(page, 64, -3.5);
  await shot("west");
  const touch = await page.context().newCDPSession(page);
  for (const [type, x] of [
    ["touchStart", 450],
    ["touchMove", 350],
    ["touchEnd", 0],
  ] as const)
    await touch.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x ? [{ x, y: 260 }] : [],
    });
  await at(page, 64, -1.5);
  await page.mouse.move(400, 300);
  await page.mouse.wheel(-200, 0);
  await at(page, 64, -3.5);
  await page.mouse.wheel(400, 0);
  await at(page, 64, 0.5);
  await page.mouse.wheel(-50, 0);
  await at(page, 64);
  await page.getByText("Enable sound").click();
  await page.getByText("Mute").click();
  await page.getByText("Settings").click();
  await page.getByLabel("Reduced motion").check();
  await page.getByLabel("Quality").selectOption("Low");
  await page.getByText("Settings").click();
  await page.mouse.move(400, 300);
  await scroll(page, 7);
  await at(page, 92);
  const before = await profile(page);
  await page.waitForTimeout(10100);
  await at(page, 92);
  const after = await profile(page);
  expect(after.time).toBeGreaterThan(before.time);
  await shot("street");
  console.log(
    "PROFILE",
    after,
    await page.evaluate(() => {
      const gl = document.querySelector("canvas")!.getContext("webgl2")!;
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      return [
        navigator.userAgent,
        ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
        [
          ...performance.getEntriesByType("navigation"),
          ...performance.getEntriesByType("resource"),
        ].reduce(
          (sum, r) => sum + (r as PerformanceResourceTiming).transferSize,
          0,
        ),
      ];
    }),
  );
  await scroll(page, -19);
  await at(page, 16);
  await shot("reverse");
  await page.setViewportSize({ width: 390, height: 760 });
  const session = await page.context().newCDPSession(page);
  for (const [type, y] of [
    ["touchStart", 540],
    ["touchMove", 440],
    ["touchEnd", 0],
  ] as const)
    await session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: y ? [{ x: 150, y }] : [],
    });
  await at(page, 18);
  await page
    .locator("canvas")
    .evaluate((el) =>
      (el as HTMLCanvasElement)
        .getContext("webgl2")!
        .getExtension("WEBGL_lose_context")!
        .loseContext(),
    );
  await page.getByText(/3D view unavailable/).waitFor();
  expect(errors).toEqual([]);
});
test("missing district stops travel and can retry", async ({ page }) => {
  await page.route("**/ember-avenue.json", (r) => r.fulfill({ status: 503 }), {
    times: 1,
  });
  await page.goto("/");
  await page.getByRole("alert").waitFor();
  await at(page, 0, -11);
  await page.mouse.move(300, 300);
  await scroll(page, 9);
  await at(page, 0, -11);
  await page.getByText("Retry").click();
  await expect.poll(async () => (await profile(page)).chunks).toBe(2);
  await page.mouse.move(300, 300);
  await page.getByText("Skip intro").click();
  await at(page, 64);
});

test("change height, drag to look and move sideways beyond the gate", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Skip intro").click();
  await at(page, 64);
  await page.mouse.move(410, 300);
  await scroll(page, -16);
  await at(page, 0);
  await page.mouse.move(420, 310);
  await page.keyboard.down("Alt");
  await page.mouse.wheel(0, -400);
  await expect.poll(async () => (await profile(page)).lift).toBe(1);
  await page.mouse.wheel(0, 400);
  await page.keyboard.up("Alt");
  await expect.poll(async () => (await profile(page)).lift).toBe(0);
  await page.mouse.down();
  await page.mouse.move(540, 210, { steps: 6 });
  await page.mouse.up();
  await expect
    .poll(async () => (await profile(page)).pitch)
    .toBeGreaterThan(0.35);
  await expect.poll(async () => (await profile(page)).yaw).toBeLessThan(-0.4);
  await at(page, 0);
  await page.screenshot({ path: "docs/review/look.jpg" });
  await scroll(page, 23);
  await at(page, 92);
  await page.mouse.wheel(-200, 0);
  await at(page, 92, -1.4);
  const session = await page.context().newCDPSession(page);
  for (const [type, y] of [
    ["touchStart", 390],
    ["touchMove", 190],
    ["touchEnd", 0],
  ] as const)
    await session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: y ? [{ x: 795, y }] : [],
    });
  await expect.poll(async () => (await profile(page)).lift).toBe(1);
  await at(page, 92, -1.4);
});
test("required GLB failure can recover with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/watcher.glb", (r) => r.fulfill({ status: 503 }), {
    times: 1,
  });
  await page.goto("/");
  await page.getByText(/Model loading failed/).waitFor();
  await page.getByText("Retry").click();
  await at(page, 64);
  expect((await profile(page)).intro).toBe(false);
});
