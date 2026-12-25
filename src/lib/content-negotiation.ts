interface AcceptEntry {
  type: string;
  subtype: string;
  q: number;
}

function parseAccept(header: string): AcceptEntry[] {
  return header.split(",").map((part) => {
    const [mediaType, ...params] = part.trim().split(";").map((s) => s.trim());
    const [type, subtype] = (mediaType || "*/*").split("/");
    let q = 1;
    for (const param of params) {
      const [key, value] = param.split("=");
      if (key === "q" && value) q = parseFloat(value) || 0;
    }
    return { type: type || "*", subtype: subtype || "*", q };
  });
}

function matchQuality(entries: AcceptEntry[], type: string, subtype: string): number | null {
  let best: number | null = null;
  for (const entry of entries) {
    const typeMatches = entry.type === "*" || entry.type === type;
    const subtypeMatches = entry.subtype === "*" || entry.subtype === subtype;
    if (typeMatches && subtypeMatches && (best === null || entry.q > best)) best = entry.q;
  }
  return best;
}

/** Whether a client's Accept header ranks text/markdown strictly above text/html. */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const entries = parseAccept(acceptHeader);
  const markdownQ = matchQuality(entries, "text", "markdown");
  if (markdownQ === null || markdownQ <= 0) return false;
  const htmlQ = matchQuality(entries, "text", "html") ?? 0;
  return markdownQ > htmlQ;
}
