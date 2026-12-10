//const items = [
//    { id: 1, title: "Deep Rock Galactic", category: "Co-op / Shooter", description: "A coop shooter where you mine for minerals as dwarfs on another planet", rating: 8, link: "https://store.steampowered.com/app/548430/Deep_Rock_Galactic/", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/548430/37b58a6c4816ee60b0ca97cb6724d6e904c58c41/header.jpg?t=1790248272"},
//    { id: 2, title: "A Hat in Time", category: "Platformer", description: "A cute platformer with collectathon elements", rating: 9, link: "https://store.steampowered.com/app/253230/A_Hat_in_Time/", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/253230/header.jpg?t=1790173529"},
//    { id: 3, title: "Don't Starve Together", category: "Survival", description: "A difficult survial game that can be played in multiplayer", rating: 8, link: "https://store.steampowered.com/app/322330/Dont_Starve_Together/", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/322330/51e5f44e4e38ce02a985687df4fdc8feb678219b/header.jpg?t=1790287771"},
//];

export const items = [
  {
    id: 1,
    title: "Deep Rock Galactic",
    category: "Co-op / Shooter",
    description: "A coop shooter where you mine for minerals as dwarfs on another planet.",
    rating: 8,
    link: "https://store.steampowered.com/app/548430/Deep_Rock_Galactic/",
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/548430/37b58a6c4816ee60b0ca97cb6724d6e904c58c41/header.jpg?t=1790248272"
  },
  {
    id: 2,
    title: "A Hat in Time",
    category: "Platformer",
    description: "A cute platformer with collectathon elements",
    rating: 9,
    link: "https://store.steampowered.com/app/253230/A_Hat_in_Time/",
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/253230/header.jpg?t=1790173529"
  },
  {
    id: 3,
    title: "Example Game",
    category: "Adventure",
    description: "A difficult survial game that can be played in multiplayer",
    rating: 8,
    link: "https://store.steampowered.com/app/322330/Dont_Starve_Together/",
    image: "https://store.steampowered.com/app/322330/Dont_Starve_Together/", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/322330/51e5f44e4e38ce02a985687df4fdc8feb678219b/header.jpg?t=1790287771"
  },
  {
    id: 4,
    title: "Don't Starve Together",
    category: "Survival",
    description: "A short description of the game.",
    rating: 8,
    link: "https://example.com",
    image: "/images/example-game.jpg"
  },
  {
    id: 5,
    title: "Example Game",
    category: "Adventure",
    description: "A short description of the game.",
    rating: 8,
    link: "https://example.com",
    image: "/images/example-game.jpg"
  },
  {
    id: 6,
    title: "Example Game",
    category: "Adventure",
    description: "A short description of the game.",
    rating: 8,
    link: "https://example.com",
    image: "/images/example-game.jpg"
  },
];

export function getItemById(id) {
  return items.find(item => item.id === id);
}

export function getItemsByRating(rating) {
  return items.filter(item => Number(item.rating) === Number(rating));
}

export function getAverageRating() {
  if (items.length === 0) return 0;

  const total = items.reduce((sum, item) => sum + item.rating, 0);
  return total / items.length;
}

const parsedItems = JSON.parse(JSON.stringify(items));
console.log("JSON round-trip check:", parsedItems[0].title);