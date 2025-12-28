export function tokenize(input: string) {
    const normalized = input
      .normalize("NFKC")
      .toLowerCase()
      .trim();
  
    const raw = normalized.split(/[^a-z0-9]+/g).filter(Boolean);
  
    // drop 1-char tokens to reduce noise
    const tokens = raw.filter((t) => t.length >= 2);
  
    // dedupe, keep order
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const t of tokens) {
      if (!seen.has(t)) {
        seen.add(t);
        unique.push(t);
      }
    }
    return unique;
  }
  