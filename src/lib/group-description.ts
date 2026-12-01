export interface GroupDescription {
  /** The descriptive sentence(s). */
  text: string;
  /** "12 séances" when the description ends with a session count, to be shown on its own line in bold. */
  sessions: string | undefined;
  /** Punctuation left after the count (kept outside the bold part). */
  trailing: string;
}

const SESSIONS_AT_END = /^(.*?)\s*(\d+\s*séances?)\s*([.!]?)\s*$/is;

/** Splits "Une phrase.\n12 séances." into the sentence and its session count; any other text is returned as is. */
export function parseGroupDescription(description: string): GroupDescription {
  const match = SESSIONS_AT_END.exec(description.trim());
  const text = match?.[1]?.trim();
  const sessions = match?.[2];
  if (text === undefined || text === '' || sessions === undefined) {
    return { text: description.trim(), sessions: undefined, trailing: '' };
  }
  return { text, sessions: sessions.replace(/\s+/g, ' '), trailing: match?.[3] ?? '' };
}
