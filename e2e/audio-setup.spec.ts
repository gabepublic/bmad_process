import { test, expect } from "@playwright/test";

/**
 * Story 2.1 E2E: Microphone setup — permission, waveform, errors.
 */

test.describe("Audio setup (Story 2.1)", () => {
  test("shows setup UI with Check microphone button", async ({ page }) => {
    await page.goto("/audio-setup");

    await expect(page.getByRole("heading", { name: /microphone setup/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /check microphone/i })).toBeVisible();
  });

  test("shows error when getUserMedia is denied", async ({ page }) => {
    await page.addInitScript(() => {
      const rejectMic = () =>
        Promise.reject(new DOMException("Permission denied", "NotAllowedError"));
      Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
        value: rejectMic,
        configurable: true,
      });
    });
    await page.goto("/audio-setup");
    await page.getByRole("button", { name: /check microphone/i }).click();

    const errorAlert = page.getByRole("alert").filter({ hasText: /denied|allow|settings/i });
    await expect(errorAlert).toBeVisible({ timeout: 5000 });
  });
});

/**
 * Story 2.2 E2E: Speaker/volume test — play, volume slider, replay.
 */
test.describe("Speaker test (Story 2.2)", () => {
  test("shows speaker test UI with Play test and Replay", async ({ page }) => {
    await page.goto("/speaker-test");

    await expect(page.getByRole("heading", { name: /speaker test/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /play test/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /replay/i })).toBeVisible();
  });

  test("volume slider is present and Play test works", async ({ page }) => {
    await page.goto("/speaker-test");

    const slider = page.getByRole("slider", { name: /volume/i });
    await expect(slider).toBeVisible();
    await slider.fill("0.5");

    await page.getByRole("button", { name: /play test/i }).click();
  });
});
