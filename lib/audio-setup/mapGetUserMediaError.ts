/**
 * Maps getUserMedia DOMException errors to user-facing messages.
 * Story 2.1: Error handling per AC #3 and Dev Notes.
 */

export type MicErrorCode =
  | "NotAllowedError"
  | "NotFoundError"
  | "NotReadableError"
  | "OverconstrainedError"
  | "SecurityError"
  | "AbortError"
  | "Unknown";

export interface MicErrorResult {
  code: MicErrorCode;
  message: string;
  recoveryHint: string;
}

/**
 * Maps a DOMException (or Error) from getUserMedia to a user-facing result.
 */
export function mapGetUserMediaError(error: unknown): MicErrorResult {
  if (error instanceof DOMException) {
    switch (error.name) {
      case "NotAllowedError":
        return {
          code: "NotAllowedError",
          message: "Microphone access was denied.",
          recoveryHint: "Allow microphone access in your browser or site settings, then try again.",
        };
      case "NotFoundError":
        return {
          code: "NotFoundError",
          message: "No microphone was found.",
          recoveryHint: "Connect a microphone and refresh the page.",
        };
      case "NotReadableError":
        return {
          code: "NotReadableError",
          message: "Microphone is in use by another app.",
          recoveryHint: "Close other apps using the microphone, then try again.",
        };
      case "OverconstrainedError":
        return {
          code: "OverconstrainedError",
          message: "Microphone doesn't meet requirements.",
          recoveryHint: "Try a different microphone or browser.",
        };
      case "SecurityError":
        return {
          code: "SecurityError",
          message: "Microphone access is not allowed in this context.",
          recoveryHint: "Use HTTPS or localhost and try again.",
        };
      case "AbortError":
        return {
          code: "AbortError",
          message: "Request was cancelled.",
          recoveryHint: "Click \"Check microphone\" to try again.",
        };
      default:
        return {
          code: "Unknown",
          message: "Something went wrong accessing the microphone.",
          recoveryHint: "Refresh the page and try again.",
        };
    }
  }
  return {
    code: "Unknown",
    message: "Something went wrong accessing the microphone.",
    recoveryHint: "Refresh the page and try again.",
  };
}
