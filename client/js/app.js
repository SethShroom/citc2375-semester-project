const projectTitle = "SILLY GAMES I HAVE";
const maxRating = 10;

const itemList = document.querySelector("#item-list");
const ratingFilter = document.querySelector("#rating-filter");

const lastRating = "lastSelectedRating";
ratingFilter.value = localStorage.getItem(lastRating) || "all";

const favorites = "favoriteItemIds";

function loadFavoriteIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(favorites) || "[]");
    return new Set(saved);
  } catch {
    return new Set();
  }
}

const favoriteIds = loadFavoriteIds();

function saveFavoriteIds() {
  localStorage.setItem(favorites, JSON.stringify([...favoriteIds]));
}

function renderItems(itemsToRender) {
  itemList.replaceChildren();

  if (itemsToRender.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Nothing has this rating.";
    itemList.append(message);
    return;
  }

  itemsToRender.forEach(item => {
    const card = document.createElement("article");
    card.className = "item-card";

    const title = document.createElement("h2");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = `Description: ${item.description}`;

    const category = document.createElement("p");
    category.textContent = `Category: ${item.category}`;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ${item.rating}/${maxRating}`;

    const link = document.createElement("a");
    link.href = item.link;
    link.textContent = `Steam Page`;
    link.target = "_blank";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `Game Art`;
    image.className = "img";

    const favoriteButton = document.createElement("button");
    favoriteButton.type = "button";
    favoriteButton.setAttribute(
      "aria-pressed",
      String(favoriteIds.has(item.id))
    );
    favoriteButton.textContent = favoriteIds.has(item.id)
      ? "★ Favorited"
      : "☆ Favorite";

    favoriteButton.addEventListener("click", () => {
      if (favoriteIds.has(item.id)) {
        favoriteIds.delete(item.id);
      } else {
        favoriteIds.add(item.id);
      }

      saveFavoriteIds();
      renderItems(getVisibleItems());
    });

    card.append(title, description, category, rating, link, image, favoriteButton);
    itemList.append(card);
  });
}

function getVisibleItems() {
  const selectedRating = ratingFilter.value;

  return selectedRating === "all"
    ? items
    : getItemsByRating(selectedRating);
}

ratingFilter.addEventListener("change", () => {
  ratingFilter.addEventListener("change", () => {
  localStorage.setItem(lastRating, ratingFilter.value);
  renderItems(getVisibleItems());
});
});

renderItems(getVisibleItems());
