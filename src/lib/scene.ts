/** Loads the realistic orbital Earth artwork used by the hero scene. */
export const IMAGE = { w: 1536, h: 864 };

export function bakePair(
  _art: unknown,
  onProgress: (p: number) => void,
): { night: Promise<Blob>; day: Promise<Blob> } {
  const image = (async () => {
    const response = await fetch("/img/orbit-earth.webp");
    if (!response.ok) {
      throw new Error(`Unable to load /img/orbit-earth.webp: ${response.status}`);
    }
    const blob = await response.blob();
    onProgress(0.5);
    return blob;
  })();

  // The same photographic plate is used for both scene states. The existing
  // day-layer mask remains available for the intro transition without
  // substituting the previous synthetic canvas illustration.
  const day = image.then((blob) => {
    onProgress(1);
    return blob;
  });

  return { night: image, day };
}
