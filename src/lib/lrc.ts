export interface LrcLine {
  at: number;
  text: string;
  words?: LyricWord[];
}

export interface LyricWord {
  at: number;
  duration: number;
  text: string;
}

export interface LyricCue {
  at: number;
  top: string;
  romanization?: string;
  bottom?: string;
  other1?: string;
  other2?: string;
  words?: LyricWord[];
  romanizationWords?: LyricWord[];
  bottomWords?: LyricWord[];
  other1Words?: LyricWord[];
  other2Words?: LyricWord[];
}

const stamp = /\[(\d{1,3}):([0-5]?\d)(?:[.:](\d{1,3}))?\]/g;
const enhancedStamp = /^\s*\[([+-]?\d+),([+-]?\d+)\](.*)$/;
const enhancedWordStamp = /\(([+-]?\d+),([+-]?\d+)(?:,[+-]?\d+)?\)/g;
const han = /[\u3400-\u9fff\uf900-\ufaff]/g;
const kana = /[\u3040-\u30ff]/g;

function cleanText(input: string) {
  return input.replace(enhancedWordStamp, "").trim();
}

function parseEnhancedWords(input: string, offset: number) {
  const matches = [...input.matchAll(enhancedWordStamp)];
  if (!matches.length) return undefined;

  const words: LyricWord[] = [];
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const start = Number(match[1]) / 1000 + offset;
    const duration = Number(match[2]) / 1000;
    const from = (match.index || 0) + match[0].length;
    const to = matches[index + 1]?.index ?? input.length;
    const text = input.slice(from, to);
    if (!text || !Number.isFinite(start) || !Number.isFinite(duration)) continue;
    words.push({ at: Math.max(0, start), duration: Math.max(0, duration), text });
  }

  return words.length ? words : undefined;
}

function jsonText(input: string) {
  try {
    const data = JSON.parse(input) as { t?: unknown; c?: unknown };
    if (!Number.isFinite(data.t as number) || !Array.isArray(data.c)) return null;
    const text = data.c
      .map((part) => typeof part === "object" && part ? String((part as { tx?: unknown }).tx ?? "") : "")
      .join("")
      .trim();
    if (!text) return null;
    return { at: Number(data.t) / 1000, text };
  } catch {
    return null;
  }
}

export function parseLrc(source: string): LrcLine[] {
  const offset = Number(source.match(/^\s*\[offset:([+-]?\d+)\]\s*$/im)?.[1] || 0) / 1000;
  const result: LrcLine[] = [];

  for (const raw of source.replace(/^\ufeff/, "").split(/\r?\n/)) {
    const metadata = jsonText(raw.trim());
    if (metadata) {
      result.push({ at: Math.max(0, metadata.at + offset), text: metadata.text });
      continue;
    }

    const enhanced = raw.match(enhancedStamp);
    if (enhanced) {
      const at = Number(enhanced[1]) / 1000;
      const text = cleanText(enhanced[3]);
      const words = parseEnhancedWords(enhanced[3], offset);
      if (Number.isFinite(at) && text) result.push({ at: Math.max(0, at + offset), text, words });
      continue;
    }

    const matches = [...raw.matchAll(stamp)];
    const text = cleanText(raw.replace(stamp, ""));
    if (!matches.length || !text) continue;

    for (const match of matches) {
      const fraction = match[3] ? Number(`0.${match[3]}`) : 0;
      const at = Math.max(0, Number(match[1]) * 60 + Number(match[2]) + fraction + offset);
      result.push({ at, text });
    }
  }

  return result
    .sort((a, b) => a.at - b.at)
    .filter((line, index, lines) => !index || line.at !== lines[index - 1].at || line.text !== lines[index - 1].text);
}

function groupSingle(lines: LrcLine[]): LyricCue[] {
  const groups = new Map<number, LrcLine[]>();
  for (const line of lines) {
    const key = Math.round(line.at * 1000) / 1000;
    const grouped = groups.get(key) || [];
    if (!grouped.some((entry) => entry.text === line.text)) grouped.push(line);
    groups.set(key, grouped);
  }

  return [...groups.entries()].map(([at, linesAtTime]) => {
    if (linesAtTime.length < 2) return { at, top: linesAtTime[0].text, words: linesAtTime[0].words };
    const chinese = linesAtTime.findIndex((line) => (line.text.match(han)?.length || 0) > 0 && (line.text.match(kana)?.length || 0) === 0);
    const topIndex = chinese >= 0 ? chinese : 0;
    const top = linesAtTime[topIndex];
    const bottom = linesAtTime.find((_, index) => index !== topIndex);
    return { at, top: top.text, words: top.words, bottom: bottom?.text, bottomWords: bottom?.words };
  });
}

type TrackName = "romanization" | "bottom" | "other1" | "other2";
type TrackWordName = "romanizationWords" | "bottomWords" | "other1Words" | "other2Words";

function mergeTrack(cues: LyricCue[], lines: LrcLine[], field: TrackName, wordField: TrackWordName) {
  if (!lines.length) return;
  if (!cues.length) {
    lines.forEach((line) => cues.push({ at: line.at, top: "", [field]: line.text, [wordField]: line.words } as LyricCue));
    return;
  }

  const used = new Set<number>();
  for (const cue of cues) {
    let nearest = -1;
    let distance = 1.25;
    for (let candidate = 0; candidate < lines.length; candidate += 1) {
      if (used.has(candidate)) continue;
      const current = Math.abs(lines[candidate].at - cue.at);
      if (current < distance) {
        nearest = candidate;
        distance = current;
      }
      if (lines[candidate].at > cue.at + distance) break;
    }
    if (nearest < 0) continue;
    used.add(nearest);
    (cue as unknown as Record<string, unknown>)[field] = lines[nearest].text;
    (cue as unknown as Record<string, unknown>)[wordField] = lines[nearest].words;
  }

  for (let index = 0; index < lines.length; index += 1) {
    if (used.has(index)) continue;
    const line = lines[index];
    let cue = cues.find((entry) => Math.abs(entry.at - line.at) < 0.001);
    if (!cue) {
      cue = { at: line.at, top: "" };
      cues.push(cue);
    }
    (cue as unknown as Record<string, unknown>)[field] = line.text;
    (cue as unknown as Record<string, unknown>)[wordField] = line.words;
  }
}

export function buildLyrics(
  primarySource: string,
  translationSource?: string,
  romanizationSource?: string,
  other1Source?: string,
  other2Source?: string
): LyricCue[] {
  const primary = parseLrc(primarySource);
  const configured = [
    { source: translationSource || "", field: "bottom" as const, wordField: "bottomWords" as const },
    { source: romanizationSource || "", field: "romanization" as const, wordField: "romanizationWords" as const },
    { source: other1Source || "", field: "other1" as const, wordField: "other1Words" as const },
    { source: other2Source || "", field: "other2" as const, wordField: "other2Words" as const }
  ].map((track) => ({ ...track, lines: parseLrc(track.source) })).filter((track) => track.lines.length);
  if (!configured.length) return groupSingle(primary);
  if (!primary.length) {
    const fallback = configured.shift()!;
    const cues: LyricCue[] = fallback.lines.map((line) => ({
      at: line.at,
      top: line.text,
      words: line.words
    }));
    configured.forEach((track) => mergeTrack(cues, track.lines, track.field, track.wordField));
    return cues.sort((a, b) => a.at - b.at);
  }

  const cues = primary.map((line) => ({ at: line.at, top: line.text, words: line.words }));
  configured.forEach((track) => mergeTrack(cues, track.lines, track.field, track.wordField));
  return cues.sort((a, b) => a.at - b.at);
}
