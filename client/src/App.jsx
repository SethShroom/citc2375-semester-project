import { useMemo, useState } from "react";
import Header from "./components/Header";
import ItemList from "./components/ItemList";
import { items, getAverageRating } from "./data";
import "./App.css";

const FAVORITES_KEY = "favoriteItemIds";
const RATING_KEY = "lastSelectedRating";

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function App() {
  const [ratingFilter, setRatingFilter] = useState(
    () => localStorage.getItem(RATING_KEY) || "all"
  );
  const [favoriteIds, setFavoriteIds] = useState(loadFavorites);

  const visibleItems = useMemo(() => {
    if (ratingFilter === "all") return items;

    return items.filter(item => Number(item.rating) === Number(ratingFilter));
  }, [ratingFilter]);

  function handleRatingChange(event) {
    const rating = event.target.value;
    setRatingFilter(rating);
    localStorage.setItem(RATING_KEY, rating);
  }

  function handleToggleFavorite(id) {
    setFavoriteIds(currentIds => {
      const nextIds = currentIds.includes(id)
        ? currentIds.filter(favoriteId => favoriteId !== id)
        : [...currentIds, id];

      localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextIds));
      return nextIds;
    });
  }

  return (
    <>
      <Header />

      <main className="content-width">
        <h2>The games I like.</h2>
        <p>These are some games I like, along with basic details on them.</p>

        <p>Average rating: {getAverageRating().toFixed(1)}/10</p>

        <label htmlFor="rating-filter">Filter by rating:</label>{" "}
        <select
          id="rating-filter"
          value={ratingFilter}
          onChange={handleRatingChange}
        >
          <option value="all">All</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(rating => (
            <option key={rating} value={rating}>
              {rating}
            </option>
          ))}
        </select>

        <ItemList
          items={visibleItems}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>
    </>
  );
}