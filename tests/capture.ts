import type { Page } from "@playwright/test";
import { writeFileSync } from "node:fs";
export async function record(page: Page) {
  await page.evaluate(() => {
    const stream = document.querySelector("canvas")!.captureStream(24);
    const video = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp8",
      videoBitsPerSecond: 3200000,
    });
    const chunks: Blob[] = [];
    video.ondataavailable = (e) => chunks.push(e.data);
    const done = new Promise<string>((resolve) => {
      video.onstop = () => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1]);
        reader.readAsDataURL(new Blob(chunks));
        stream.getTracks().forEach((t) => t.stop());
      };
    });
    Object.assign(window, {
      finishRecording: () => {
        video.stop();
        return done;
      },
    });
    video.start();
  });
  return async (path: string) => {
    const encoded = await page.evaluate(() =>
      (
        window as Window &
          typeof globalThis & { finishRecording: () => Promise<string> }
      ).finishRecording(),
    );
    writeFileSync(path, Buffer.from(encoded, "base64"));
  };
}
