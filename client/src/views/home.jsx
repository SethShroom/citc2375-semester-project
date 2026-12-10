import ItemList from "../components/ItemList";

export default function Home({
  items,
  favoriteIds,
  onToggleFavorite,
  ratingFilter,
  onRatingChange
}) {
  const visibleItems =
    ratingFilter === "all"
      ? items
      : items.filter(item => Number(item.rating) === Number(ratingFilter));

  return (
    <main className="content-width">
      <h2>The games I like.</h2>
      <p>These are some games I like, along with basic details on them.</p>

      <label htmlFor="rating-filter">Filter by rating:</label>{" "}
      <select
        id="rating-filter"
        value={ratingFilter}
        onChange={event => onRatingChange(event.target.value)}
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
        onToggleFavorite={onToggleFavorite}
      />
    </main>
  );
}