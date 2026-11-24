export function certificateDetails(player, rank) {
  const variant = player.gender === 'female' ? 'shieldmaiden' : 'viking';
  const title = player.gender === 'female' ? 'HONORARY SHIELD-MAIDEN' : player.gender === 'male' ? 'HONORARY VIKING' : 'HONORARY NORSE NOMAD';
  return {
    image: `/images/certificates/${variant}.webp`,
    name: player.name?.trim() || 'The Nameless Traveler',
    title,
    virtue: {honor:'HONOR', wisdom:'WISDOM', truth:'TRUTH', courage:'COURAGE'}[rank] || 'COURAGE',
    titleSize: player.gender === 'male' ? 46 : 43,
    titleX: player.gender === 'male' ? 724 : 714,
    titleWidth: player.gender === 'male' ? 470 : 560,
  };
}

// PNG pHYs chunk for 11,811 pixels/metre (300 DPI), including its CRC.
const printDensityChunk = new Uint8Array([
  0, 0, 0, 9, 112, 72, 89, 115, 0, 0, 46, 35, 0, 0, 46, 35, 1, 120, 165, 63, 118,
]);

export async function withCertificatePrintDensity(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const view = new DataView(bytes.buffer);
  // Start after the 8-byte PNG signature and keep IHDR first.
  const headerEnd = 8 + 12 + view.getUint32(8);
  const parts = [bytes.subarray(0, headerEnd), printDensityChunk];
  for (let offset = headerEnd; offset < bytes.length;) {
    const end = offset + 12 + view.getUint32(offset);
    // Skip any density supplied by the browser to avoid duplicate pHYs chunks.
    if (view.getUint32(offset + 4) !== 0x70485973) {
      parts.push(bytes.subarray(offset, end));
    }
    offset = end;
  }
  return new Blob(parts, {type: 'image/png'});
}
