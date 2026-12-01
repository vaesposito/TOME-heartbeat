import { parseFrontmatter } from "@/lib/tome/schema";

export interface StandupSections {
  whatIsThis: string;
  headline: string;
  progress: string;
  blockers: string;
  upNext: string;
  fallback: string;
}

const MIN_HEADLINE_SENTENCE_LENGTH = 20;
const MAX_HEADLINE_LENGTH = 120;

/**
 * How much of one At a glance section the card shows.
 *
 * The standup page keeps the whole report. The card is a recap, and a
 * section past this length is the part a reader opens the standup to finish.
 */
export const GLANCE_MAX_CHARS = 280;

/**
 * Turn a standup section into lines the card can show.
 *
 * Bullets written on one line (`done this - done that`) become their own
 * lines, blank lines are kept, and anything past `maxChars` stops on a word.
 */
export function formatGlanceSection(
  content: string,
  maxChars: number = GLANCE_MAX_CHARS,
): string {
  const lines = content
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/([^\n])\s+[-*•]\s+/g, "$1\n- ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (lines.length <= maxChars) return lines;
  const boundary = lines.lastIndexOf(" ", maxChars);
  const end = boundary >= Math.floor(maxChars * 0.6) ? boundary : maxChars;
  return `${lines.slice(0, end).replace(/[\s,;:]+$/u, "")}…`;
}

export function plainStandupHeadline(headline: string): string {
  return headline
    .replace(/^#{1,6}\s+/, "")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|__|~~|`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Legacy standups sometimes put an entire report into `## Headline`. Keep the
 * report intact in storage while presenting only its first meaningful
 * sentence. New reports already follow the one-sentence contract.
 */
export function summarizeStandupHeadline(headline: string): string {
  const normalized = plainStandupHeadline(headline);
  if (!normalized) return "";

  const sentenceEnds = normalized.matchAll(
    /[.!?](?=\s+[A-Z0-9]|\s*$)/g,
  );
  for (const match of sentenceEnds) {
    const end = (match.index ?? 0) + match[0].length;
    if (end >= MIN_HEADLINE_SENTENCE_LENGTH) {
      return normalized.slice(0, end);
    }
  }

  if (normalized.length <= MAX_HEADLINE_LENGTH) return normalized;
  const wordBoundary = normalized.lastIndexOf(" ", MAX_HEADLINE_LENGTH);
  const end = wordBoundary >= MIN_HEADLINE_SENTENCE_LENGTH
    ? wordBoundary
    : MAX_HEADLINE_LENGTH;
  return `${normalized.slice(0, end).replace(/[,:;—-]+$/, "")}…`;
}

type StandupSectionKey =
  | "whatIsThis"
  | "headline"
  | "progress"
  | "blockers"
  | "upNext";

const SECTION_ALIASES: Record<string, StandupSectionKey> = {
  "what is this": "whatIsThis",
  headline: "headline",
  progress: "progress",
  "since last update": "progress",
  "what changed": "progress",
  accomplishments: "progress",
  completed: "progress",
  "asks / blockers": "blockers",
  "asks/blockers": "blockers",
  blockers: "blockers",
  "up next": "upNext",
};

function sectionKey(label: string): StandupSectionKey | undefined {
  const normalized = label
    .replace(/\([^)]*\)\s*$/, "")
    .replace(/:$/, "")
    .trim()
    .toLowerCase();
  return SECTION_ALIASES[normalized];
}

export function parseStandup(markdown: string): StandupSections {
  const [, body] = parseFrontmatter(markdown);
  const normalizedBody = body.replace(
    /\*\*\s*(what is this|headline|progress|since last update|what changed|accomplishments|completed|asks\s*\/?\s*blockers|blockers|up next)\s*:?\s*\*\*/gi,
    (_match, label: string) => `\n## ${label}\n`,
  );
  const sections: Partial<Record<StandupSectionKey, string>> = {};
  const heading = /^#{2,3}\s+(.+?)\s*$/gm;
  const matches = [...normalizedBody.matchAll(heading)];
  for (let index = 0; index < matches.length; index++) {
    const key = sectionKey(matches[index][1]);
    if (!key) continue;
    const start = (matches[index].index ?? 0) + matches[index][0].length;
    const end =
      index + 1 < matches.length
        ? matches[index + 1].index ?? normalizedBody.length
        : normalizedBody.length;
    sections[key] = normalizedBody.slice(start, end).trim();
  }
  const structured = Boolean(
    sections.whatIsThis ||
      sections.headline ||
      sections.progress ||
      sections.blockers ||
      sections.upNext,
  );
  return {
    whatIsThis: sections.whatIsThis ?? "",
    headline: sections.headline ?? "",
    progress: sections.progress ?? "",
    blockers: sections.blockers ?? "",
    upNext: sections.upNext ?? "",
    fallback: structured ? "" : body.trim(),
  };
}
