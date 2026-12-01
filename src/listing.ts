/** The message path keeps the listing it was opened from. */

export function messagePath(listingId: string): string {
  const id = listingId.trim();
  if (!id) return '/message';
  return `/message?listing=${encodeURIComponent(id)}`;
}
