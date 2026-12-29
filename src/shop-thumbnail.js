// Preview framing only. Original product artwork, mockups, and purchase links are unchanged.
export function merchPreview(title='') {
  if (/^Honorary (?:Shield-Maiden|Viking) Certificate\b/i.test(title)) return 'certificate';
  if (/\b(?:baby|toddler|infant|bodysuit)\b/i.test(title)) return 'small-clothing';
  if (/\bmug\b/i.test(title)) return 'mug';
  if (/\bcalendar\b/i.test(title)) return 'calendar';
  if (/\bposter\b/i.test(title)) return 'poster';
  if (/\bmouse pad\b/i.test(title)) return 'accessory';
  if (/\b(?:t-shirt|hoodie|sweatshirt)\b/i.test(title)) return 'clothing';
  return 'standard';
}
