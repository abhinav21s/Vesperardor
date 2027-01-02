import { writeFileSync } from "node:fs";
import { test, expect } from "@playwright/test";
test.use({ viewport: { width: 1120, height: 740 } });
for (const [id, url] of Object.entries({
  pilot: "varkhen&pilot",
  rider: "varkhen",
  far: "varkhen&lod=1",
  lineup: "citizens",
  activity: "citizens&activity",
  distant: "citizens&lod=1",
})) {
  test("study " + id, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/?" + url);
    await page.getByText("Lantern light").waitFor({ timeout: 45000 });
    const profile = () =>
      page
        .locator("canvas")
        .evaluate((el) => JSON.parse(el.dataset.profile || "{}"));
    const shot = async (key: string) => {
      await page.waitForTimeout(940);
      console.log(key, JSON.stringify(await profile()));
      await page.screenshot({
        path:
          "reviews/stage-0" +
          (url.startsWith("varkhen") ? 5 : 6) +
          "/" +
          key +
          ".jpg",
        quality: 95,
      });
    };
    await page.mouse.move(430, 330);
    await shot(id);
    const before = await profile();
    await shot(id + "-later");
    const after = await profile();
    expect(after.pose).not.toEqual(before.pose);
    expect(after.radius).toBeCloseTo(before.radius, 6);
    if (id === "pilot" || id === "rider") {
      await page.mouse.wheel(-400, 0);
      await shot(id + "-front");
      for (let i = 0; i < 3; i++) await page.mouse.wheel(400, 0);
      await shot(id + "-rear");
      await page.mouse.wheel(-400, 0);
      await page.mouse.wheel(-310, 0);
      await page.mouse.wheel(0, 400);
      await shot(id + "-near");
      await page.mouse.wheel(0, -400);
      await page.mouse.wheel(0, -400);
      await shot(id + "-reverse");
    }
    if (id === "lineup") {
      await page.mouse.wheel(0, 400);
      await page.mouse.wheel(400, 0);
      await shot("lineup-side");
      await page.mouse.wheel(-400, 0);
      await page.mouse.wheel(0, -400);
    }
    await page.getByText("Lantern light").click();
    await shot(id + "-warm");
    expect(errors).toEqual([]);
  });
}
test.use({ actionTimeout: 15000 });
test("portraits", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 550 });
  for (const i of [0, 4, 1, 2, 3, 5, 6, 7]) {
    await page.goto("/?citizens&face=" + i);
    await page.getByText("Lantern light").waitFor();
    const capture = async (name: string) => {
      await page.waitForTimeout(750);
      // Wait for the open part of the three-second idle before comparing eyes.
      await expect
        .poll(async () =>
          page.locator("canvas").evaluate((el) => {
            const t = JSON.parse(el.dataset.profile || "{}").t;
            const phase = (t + Math.sin(19) * 8389) % 3;
            return phase < 0.74 || phase > 1.78;
          }),
        )
        .toBe(true);
      await page.screenshot({
        path: "reviews/stage-06/" + name + i + ".jpg",
        quality: 95,
      });
    };
    await capture("face");
    await page.getByText("Lantern light").click();
    await capture("warm");
    if (i === 4 || i === 0) {
      await page.mouse.move(200, 240);
      await page.mouse.wheel(400, 0);
      await capture("profile");
      await page.mouse.wheel(400, 0);
      await page.mouse.wheel(400, 0);
      await capture("back");
    }
    if (i === 4 && process.env.SAMPLES) break;
  }
});
test("paused activity video and avenue", async ({ page }) => {
  test.setTimeout(180000);
  await page.goto("/?citizens&activity");
  await page.getByText("Lantern light").waitFor();
  const encoded = await page.evaluate(async () => {
    const stream = document.querySelector("canvas")!.captureStream(24);
    const video = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp8",
      videoBitsPerSecond: 2500000,
    });
    const chunks: Blob[] = [];
    video.ondataavailable = (e) => chunks.push(e.data);
    const done = new Promise<string>((resolve) => {
      video.onstop = () => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1]);
        reader.readAsDataURL(new Blob(chunks));
      };
    });
    video.start();
    await new Promise((resolve) => setTimeout(resolve, 5100));
    document.querySelector("button")!.click();
    await new Promise((resolve) => setTimeout(resolve, 5200));
    video.stop();
    return done;
  });
  const video = Buffer.from(encoded, "base64");
  expect(video.length).toBeGreaterThan(40000);
  writeFileSync("reviews/stage-06/activity.webm", video);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByText("Skip intro").click({ timeout: 45000 });
  await page.mouse.move(450, 340);
  await page.waitForTimeout(1800);
  for (let i = 0; i < 7; i++) await page.mouse.wheel(0, 400);
  const profile = () =>
    page
      .locator("canvas")
      .evaluate((el) => JSON.parse(el.dataset.profile || "{}"));
  await expect.poll(async () => Math.round((await profile()).d)).toBe(92);
  await page.mouse.wheel(140, 0);
  await page.mouse.down();
  await page.mouse.move(610, 340, { steps: 6 });
  await page.mouse.up();
  for (const key of ["avenue", "avenue-later"]) {
    await page.waitForTimeout(2400);
    console.log(key, JSON.stringify(await profile()));
    await page.screenshot({
      path: "reviews/stage-05/" + key + ".jpg",
      quality: 93,
    });
  }
  await page.mouse.wheel(0, -400);
  await expect.poll(async () => Math.round((await profile()).d)).toBe(88);
  expect(errors).toEqual([]);
});
