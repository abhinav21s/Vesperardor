import { test, expect } from "@playwright/test";

test("Blender sockets, lateral limits and paused activity", async ({
  page,
}) => {
  const canvas = page.locator("canvas");
  const profile = () =>
    canvas.evaluate((el) => JSON.parse(el.dataset.profile || "{}"));
  async function shot(name: string) {
    await page.screenshot({
      path: "reviews/stage-01/" + name + ".jpg",
      quality: 92,
    });
    console.log(name, await profile());
  }
  await page.goto("/?foundation");
  await page.getByText("Skip intro").click();
  await expect.poll(async () => (await profile()).calibration).toBe(true);
  await page.mouse.move(400, 250);
  await page.waitForTimeout(1600);
  await shot("fixture-far");
  for (const side of [-1, 1]) {
    for (let n = 0; n < 3; n++) await page.mouse.wheel(side * 400, 0);
    await expect.poll(async () => (await profile()).x).toBe(side * 5);
    await shot(side < 0 ? "left-limit" : "right-limit");
  }
  await page.mouse.wheel(-400, 0);
  await page.mouse.wheel(-100, 0);
  for (let n = 0; n < 3; n++) await page.mouse.wheel(0, 400);
  await expect.poll(async () => (await profile()).d).toBe(76);
  await shot("fixture-mid");
  await page.mouse.wheel(0, 400);
  await expect.poll(async () => (await profile()).d).toBe(80);
  await shot("fixture-near");
  await page.mouse.wheel(0, 400);
  await page.mouse.wheel(0, 400);
  await expect.poll(async () => (await profile()).d).toBe(88);
  await shot("pause-a");
  await page.waitForTimeout(10100);
  await shot("pause-b");
  expect((await profile()).d).toBe(88);
});
test("failed regional model holds a burst and retries without jumping", async ({
  page,
}) => {
  let loads = 0;
  await page.route("**/gardener.glb", (route) =>
    ++loads === 1 ? route.fulfill({ status: 503 }) : route.continue(),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("alert").waitFor();
  const canvas = page.locator("canvas");
  const profile = () =>
    canvas.evaluate((el) => JSON.parse(el.dataset.profile || "{}"));
  await page.mouse.move(410, 260);
  for (let i = 0; i < 20; i++) await page.mouse.wheel(0, 400);
  await expect
    .poll(async () => Math.round((await profile()).station * 100))
    .toBe(6400);
  await page.getByText("Retry").click();
  await expect.poll(async () => (await profile()).regionalModels).toBe(1);
  await page.waitForTimeout(750);
  expect((await profile()).station).toBeCloseTo(64);
  await page.mouse.move(410, 260);
  await page.mouse.wheel(0, 400);
  await expect.poll(async () => Math.round((await profile()).station)).toBe(68);
  expect(loads).toBe(2);
});
