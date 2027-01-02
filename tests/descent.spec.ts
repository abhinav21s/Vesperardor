import { test, expect } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { record } from "./capture";
const dir = "reviews/stage-08/";
test("continuous descent, late overlook, gallery and reverse crossing", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const frames: unknown[] = [];
  const canvas = page.locator("canvas");
  const profile = async () =>
    JSON.parse((await canvas.getAttribute("data-profile")) || "{}");
  const at = async (d: number) =>
    expect.poll(async () => (await profile()).d, { timeout: 35000 }).toBe(d);
  const shot = async (name: string) => {
    await page.screenshot({ path: dir + name + ".jpg", quality: 95 });
    frames.push({ name, ...(await profile()) });
  };
  await page.route("**/ember-avenue.json", (r) => r.fulfill({ status: 503 }), {
    times: 1,
  });
  await page.goto("/?gate");
  await at(0);
  await page.mouse.move(430, 300);
  const go = async (n: number) => {
    for (let i = 0; i < Math.abs(n); i++)
      await page.mouse.wheel(0, 400 * Math.sign(n));
  };
  await go(8);
  await at(20);
  expect((await profile()).gap).toBe(0);
  await page.getByText("Retry", { exact: true }).click();
  await expect.poll(async () => (await profile()).chunks).toBe(2);
  await page.getByText("Enable sound").click();
  await page.getByText("Mute", { exact: true }).waitFor();
  await page.mouse.move(450, 310);
  await go(-3);
  await at(8);
  await page.waitForTimeout(3000);
  await shot("bridge");
  const finish = await record(page);
  for (let i = 0; i < 56; i++) {
    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(135);
  }
  await at(64);
  expect((await profile()).cityVisible).toBe(true);
  await finish(dir + "crossing.webm");
  await shot("overlook");
  await page.getByText("Mute", { exact: true }).click();
  await page.mouse.move(450, 310);
  for (const [d, name] of [
    [56, "fan"],
    [48, "gallery"],
    [44, "crossing"],
    [36, "spring"],
    [32, "threshold"],
  ] as const) {
    await go((d - (await profile()).d) / 4);
    await at(d);
    await shot(name);
  }
  await go(3);
  await page.mouse.wheel(0, 200);
  await at(46);
  await page.mouse.wheel(-500, 0);
  await page.mouse.wheel(-500, 0);
  await expect.poll(async () => (await profile()).x).toBeLessThan(-2.6);
  await shot("west");
  await page.waitForTimeout(10000);
  await at(46);
  await shot("rest");
  await page.mouse.wheel(400, 0);
  await page.mouse.wheel(400, 0);
  await page.mouse.wheel(400, 0);
  await expect.poll(async () => (await profile()).x).toBeGreaterThan(6);
  await page.mouse.move(205, 300);
  await page.mouse.down();
  await page.mouse.move(440, 210, { steps: 6 });
  await page.mouse.up();
  await page.waitForTimeout(1200);
  await shot("east");
  await page.mouse.down();
  await page.mouse.move(205, 300, { steps: 6 });
  await page.mouse.up();
  await go(-9);
  await page.mouse.wheel(0, -200);
  await at(8);
  await expect.poll(async () => (await profile()).gap).toBe(0);
  await shot("reverse");
  expect(errors).toEqual([]);
  const gpu = await canvas.evaluate((c) => {
    const gl = (c as HTMLCanvasElement).getContext("webgl2")!;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "unknown";
  });
  writeFileSync(dir + "profile.json", JSON.stringify({ gpu, frames }, null, 2));
});
test("descent asset failure offers retry before travel", async ({ page }) => {
  await page.route("**/assets/descent.glb", (r) => r.fulfill({ status: 503 }), {
    times: 1,
  });
  await page.goto("/?gate");
  await page.getByText(/Model loading failed/).waitFor();
  await page.getByText("Retry", { exact: true }).click();
  await expect(page.locator("canvas")).toHaveAttribute(
    "data-profile",
    /passage/,
    { timeout: 35000 },
  );
});

test("compact cinematic, safe handoff and return to the carving", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 520, height: 760 });
  const loaded = page.waitForResponse("**/assets/descent-compact.glb");
  await page.goto("/");
  expect((await loaded).ok()).toBe(true);
  const state = async () =>
    JSON.parse(
      (await page.locator("canvas").getAttribute("data-profile")) || "{}",
    );
  await expect
    .poll(async () => (await state()).seconds, { timeout: 60000 })
    .toBeGreaterThan(19);
  const arch = await state();
  expect(arch.gap).toBe(1);
  expect(arch.passage).toBe(true);
  await page.screenshot({ path: dir + "portrait.jpg", quality: 95 });
  await expect
    .poll(async () => (await state()).intro, { timeout: 35000 })
    .toBe(false);
  expect((await state()).d).toBe(64);
  await page.setViewportSize({ width: 960, height: 600 });
  await page.mouse.move(205, 350);
  for (let i = 0; i < 4; i++) await page.mouse.wheel(0, -400);
  await page.mouse.wheel(0, -400);
  await expect.poll(async () => (await state()).d).toBe(44);
  await page.mouse.wheel(170, 0);
  await page.mouse.down();
  await page.mouse.move(455, 165, { steps: 9 });
  await page.mouse.up();
  await page.waitForTimeout(1400);
  await page.screenshot({ path: dir + "relief.jpg", quality: 95 });
  writeFileSync(
    dir + "compact.json",
    JSON.stringify({ arch, relief: await state() }, null, 2),
  );
  expect(errors).toEqual([]);
});
