import { describe, it, expect } from "vitest";
import { mapGetUserMediaError } from "../mapGetUserMediaError";

describe("mapGetUserMediaError", () => {
  it("maps NotAllowedError to user-facing message and recovery hint", () => {
    const err = new DOMException("Permission denied", "NotAllowedError");
    const result = mapGetUserMediaError(err);
    expect(result.code).toBe("NotAllowedError");
    expect(result.message).toContain("denied");
    expect(result.recoveryHint).toContain("Allow");
  });

  it("maps NotFoundError to no microphone message", () => {
    const err = new DOMException("No device", "NotFoundError");
    const result = mapGetUserMediaError(err);
    expect(result.code).toBe("NotFoundError");
    expect(result.message).toContain("No microphone");
    expect(result.recoveryHint).toContain("Connect");
  });

  it("maps NotReadableError to in-use message", () => {
    const err = new DOMException("Device in use", "NotReadableError");
    const result = mapGetUserMediaError(err);
    expect(result.code).toBe("NotReadableError");
    expect(result.message).toContain("in use");
  });

  it("maps SecurityError to secure context message", () => {
    const err = new DOMException("Not secure", "SecurityError");
    const result = mapGetUserMediaError(err);
    expect(result.code).toBe("SecurityError");
    expect(result.message).toContain("not allowed");
    expect(result.recoveryHint).toContain("HTTPS or localhost");
  });

  it("maps OverconstrainedError to try-different-mic message", () => {
    const err = new DOMException("Constraint failed", "OverconstrainedError");
    const result = mapGetUserMediaError(err);
    expect(result.code).toBe("OverconstrainedError");
    expect(result.message).toContain("doesn't meet requirements");
    expect(result.recoveryHint).toContain("different microphone");
  });

  it("maps AbortError to cancelled request message", () => {
    const err = new DOMException("Aborted", "AbortError");
    const result = mapGetUserMediaError(err);
    expect(result.code).toBe("AbortError");
    expect(result.message).toContain("cancelled");
    expect(result.recoveryHint).toContain("Check microphone");
  });

  it("maps unknown DOMException to generic message", () => {
    const err = new DOMException("Other", "SomeOtherError");
    const result = mapGetUserMediaError(err);
    expect(result.code).toBe("Unknown");
    expect(result.message).toContain("Something went wrong");
  });

  it("maps non-DOMException to Unknown with generic message", () => {
    const result = mapGetUserMediaError(new Error("random"));
    expect(result.code).toBe("Unknown");
    expect(result.message).toContain("Something went wrong");
  });
});
