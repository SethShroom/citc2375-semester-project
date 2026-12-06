const items = [
    { id: 1, title: "Deep Rock Galactic", category: "Co-op / Shooter", description: "A coop shooter where you mine for minerals as dwarfs on another planet", rating: 8, link: "", Image: ""},
    { id: 2, title: "A Hat in Time", category: "Platformer", description: "A cute platformer with collectathon elements", rating: 9, link: "", Image: ""},
    { id: 3, title: "Don't Starve Together", category: "Survival", description: "A difficult survial game that can be played in multiplayer", rating: 8, link: "", Image: ""},
];

function getItemById(id) {
  return items.find(item => item.id === id);
}

function getItemsByRating(rating) {
  return items.filter(item => item.rating === rating);
}

function getAverageRating() {
  if (items.length === 0) return 0;

  const total = items.reduce((sum, item) => sum + item.rating, 0);
  return total / items.length;
}

const parsedItems = JSON.parse(JSON.stringify(items));
console.log("JSON round-trip check:", parsedItems[0].title);