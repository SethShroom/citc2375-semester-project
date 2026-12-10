import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import Header from "./components/header";
import { loadItems } from "./api";
import About from "./views/about";
import AddItem from "./views/AddItem";
import Home from "./views/home";
import "./App.css";

const FAVORITES_KEY = "favoriteItemIds";

function loadFavoriteIds() {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [favoriteIds, setFavoriteIds] = useState(loadFavoriteIds);

  useEffect(() => {
    loadItems()
      .then(setItems)
      .catch((err) => {
        setError(
          err instanceof Error ? err.message : "Unable to load game data."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  function handleToggleFavorite(id) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((favoriteId) => favoriteId !== id)
        : [...currentIds, id]
    );
  }

  function handleAddItem(newItem) {
    setItems((currentItems) => [...currentItems, newItem]);
    setRatingFilter("all");
  }

  if (loading) return <p>Loading games…</p>;
  if (error) return <p role="alert">Error loading games: {error}</p>;

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              items={items}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              ratingFilter={ratingFilter}
              onRatingChange={setRatingFilter}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route
          path="/add"
          element={<AddItem onAddItem={handleAddItem} />}
        />
      </Routes>
    </>
  );
}
