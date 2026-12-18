const localPosters = import.meta.glob('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export function resolveEventImage(src: string): string {
  const filename = src.split('/').pop() || '';
  const matchKey = Object.keys(localPosters).find((key) =>
    key.endsWith(`/${filename}`),
  );
  return matchKey ? localPosters[matchKey] : src;
}