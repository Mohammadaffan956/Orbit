/** Fetches a file as a Blob, reporting byte progress 0 → 1. */
export async function loadBlob(url: string, onProgress: (p: number) => void): Promise<Blob> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const total = Number(res.headers.get("Content-Length")) || 0;
  if (!res.body || !total) { const b = await res.blob(); onProgress(1); return b; }
  const reader = res.body.getReader(), parts: Uint8Array[] = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length; onProgress(got / total);
  }
  return new Blob(parts as BlobPart[], { type: res.headers.get("Content-Type") ?? "image/webp" });
}
