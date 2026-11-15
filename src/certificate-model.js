export function certificateDetails(player, rank) {
  const variant = player.gender === 'female' ? 'shieldmaiden' : 'viking';
  const title = player.gender === 'female' ? 'HONORARY SHIELD-MAIDEN' : player.gender === 'male' ? 'HONORARY VIKING' : 'HONORARY NORSE NOMAD';
  return {
    image: `/images/certificates/${variant}.webp`,
    name: player.name?.trim() || 'The Nameless Traveler',
    title,
    virtue: {honor:'HONOR', wisdom:'WISDOM', truth:'TRUTH', courage:'COURAGE'}[rank] || 'COURAGE',
    titleSize: player.gender === 'male' ? 56 : 43,
  };
}
