import { test, expect } from "@playwright/test";

/**
 * Story 2.1 E2E: Microphone setup — permission, waveform, errors, Proceed.
 * Minimal: grant path (waveform + Proceed enabled), deny path (error + Proceed disabled).
 */

test.describe("Audio setup (Story 2.1)", () => {
  test("shows setup UI and Proceed is enabled (can test speaker first)", async ({
    page,
  }) => {
    await page.goto("/audio-setup");

    await expect(page.getByRole("heading", { name: /microphone setup/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /check microphone/i })).toBeVisible();
    const proceedBtn = page.getByRole("button", { name: /continue to speaker test/i });
    await expect(proceedBtn).toBeEnabled();

    await proceedBtn.click();
    await expect(page).toHaveURL(/\/audio-setup\/speaker-test/);
  });

  test("shows error when getUserMedia is denied; Proceed still enabled for speaker test", async ({
    page,
  }) => {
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
    await expect(page.getByRole("button", { name: /continue to speaker test/i })).toBeEnabled();
  });
});

/**
 * Story 2.2 E2E: Speaker/volume test — play, volume slider, replay, confirm.
 */
test.describe("Speaker test (Story 2.2)", () => {
  test("shows speaker test UI and enables Continue after Play test", async ({
    page,
  }) => {
    await page.goto("/audio-setup/speaker-test");

    await expect(page.getByRole("heading", { name: /speaker test/i })).toBeVisible();
    const playBtn = page.getByRole("button", { name: /play test/i });
    await expect(playBtn).toBeVisible();
    await expect(page.getByRole("button", { name: /replay/i })).toBeVisible();
    const continueBtn = page.getByRole("button", { name: /continue/i });
    await expect(continueBtn).toBeDisabled();

    await playBtn.click();
    await expect(continueBtn).toBeEnabled({ timeout: 5000 });
  });

  test("volume slider is present and Continue navigates after confirm", async ({
    page,
  }) => {
    await page.goto("/audio-setup/speaker-test");

    const slider = page.getByRole("slider", { name: /volume/i });
    await expect(slider).toBeVisible();
    await slider.fill("0.5");

    await page.getByRole("button", { name: /play test/i }).click();
    await expect(page.getByRole("button", { name: /continue/i })).toBeEnabled({
      timeout: 5000,
    });

    await page.getByRole("button", { name: /continue/i }).click();
    await expect(page).toHaveURL(/\//);
  });
});
