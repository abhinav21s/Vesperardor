import { record } from "./capture";
import { test, expect } from "@playwright/test";
import { writeFileSync } from "node:fs";
const dir = "reviews/stage-07/";
test("gate recovers, waits, opens under burst input and reverses across the landing", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/assets/gate.glb", (r) => r.fulfill({ status: 503 }), {
    times: 1,
  });
  await page.goto("/?gate");
  await page.getByText("Retry", { exact: true }).first().click();
  const canvas = page.locator("canvas");
  const profile = async () =>
    JSON.parse((await canvas.getAttribute("data-profile")) || "{}");
  const settle = async (d: number, x = 0) =>
    await expect
      .poll(
        async () => {
          const p = await profile();
          return p.d === d && Math.abs(p.x - x) < 0.01;
        },
        { timeout: 35000 },
      )
      .toBe(true);
  const frames: unknown[] = [];
  async function shot(name: string) {
    frames.push({ name, ...(await profile()) });
    await page.screenshot({ path: dir + name + ".jpg", quality: 95 });
    console.log(name);
  }
  await settle(0);
  await page.mouse.move(450, 300);
  await page.waitForTimeout(10000);
  await shot("wide");
  await page.mouse.wheel(-400, 0);
  await settle(0, -2.6);
  await shot("west");
  await page.mouse.wheel(400, 0);
  await page.mouse.wheel(400, 0);
  await settle(0, 2.6);
  await shot("east");
  await page.mouse.wheel(-260, 0);
  const go = async (n: number) => {
    for (let i = 0; i < Math.abs(n); i++)
      await page.mouse.wheel(0, 400 * Math.sign(n));
  };
  await go(3);
  await settle(12);
  await shot("middle");
  await go(1);
  await settle(16);
  await shot("stairs");
  const finish = await record(page);
  await go(1);
  await settle(20);
  await expect.poll(async () => (await profile()).gap).toBeCloseTo(0.5);
  await shot("close");
  await go(3);
  await settle(32);
  expect((await profile()).gap).toBe(1);
  await shot("beyond");
  await go(-5);
  await settle(12);
  await expect.poll(async () => (await profile()).gap).toEqual(0);
  await shot("return");
  await finish(dir + "swing.webm");
  await page.mouse.wheel(400, 0);
  await go(6);
  await settle(36, 2.6);
  expect((await profile()).gap).toBe(1);
  await go(-9);
  await settle(0, 2.6);
  await expect.poll(async () => (await profile()).gap).toBe(0);
  const device = await canvas.evaluate((c) => {
    const gl = (c as HTMLCanvasElement).getContext("webgl2")!;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "unknown";
  });
  writeFileSync(
    dir + "profile.json",
    JSON.stringify({ device, frames }, null, 2),
  );
  expect(errors).toEqual([]);
});

test("cinematic starts outside and shows the bridge", async ({ page }) => {
  await page.goto("/");
  const canvas = page.locator("canvas");
  await expect
    .poll(
      async () =>
        JSON.parse((await canvas.getAttribute("data-profile")) || "{}").seconds,
      { timeout: 35000 },
    )
    .toBeGreaterThan(0.45);
  await page.screenshot({ path: dir + "mountain.jpg", quality: 95 });
  await expect
    .poll(
      async () =>
        JSON.parse((await canvas.getAttribute("data-profile")) || "{}").seconds,
      { timeout: 35000 },
    )
    .toBeGreaterThan(13.2);
  await page.screenshot({ path: dir + "open.jpg", quality: 95 });
  expect(
    JSON.parse((await canvas.getAttribute("data-profile")) || "{}").gap,
  ).toEqual(1);
});

test("narrow gate uses only the compact export and survives rotation", async ({
  page,
}) => {
  const assets: string[] = [];
  page.on("request", (r) => {
    const path = new URL(r.url()).pathname;
    if (/^\/assets\/(gate|citizen1).*\.glb$/.test(path)) assets.push(path);
  });
  await page.setViewportSize({ width: 390, height: 740 });
  await page.goto("/?gate");
  const state = async () =>
    JSON.parse(
      (await page.locator("canvas").getAttribute("data-profile")) || "{}",
    );
  await expect
    .poll(async () => (await state()).time, { timeout: 35000 })
    .toBeGreaterThan(6);
  const wide = await state();
  await page.screenshot({ path: dir + "compact.jpg", quality: 95 });
  await page.mouse.move(175, 300);
  for (let i = 0; i < 5; i++) await page.mouse.wheel(0, 400);
  await expect.poll(async () => (await state()).gap).toBeCloseTo(0.5);
  await page.setViewportSize({ width: 740, height: 390 });
  for (let i = 0; i < 3; i++) await page.mouse.wheel(0, 400);
  await expect.poll(async () => (await state()).d).toBe(32);
  expect((await state()).gap).toBe(1);
  expect(assets.sort()).toEqual([
    "/assets/citizen1-far.glb",
    "/assets/gate-compact.glb",
  ]);
  writeFileSync(
    dir + "compact.json",
    JSON.stringify({ assets, wide, through: await state() }, null, 2),
  );
});
