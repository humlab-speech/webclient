/**
 * Features that are switched off for now but kept in the code so they can come back.
 *
 * AUTO_TRANSCRIBE_ENABLED: the "Auto-transcribe" operation (WhisperX, transcribe-dialog).
 * Off for now; session-manager refuses the `transcribe` command as well, so
 * re-enabling it needs that switch flipped too (TRANSCRIPTION_ENABLED in ApiServer.class.js).
 */
export const AUTO_TRANSCRIBE_ENABLED = false;
