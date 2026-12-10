import ItemCard from "./ItemCard";

export default function ItemList({ items, favoriteIds, onToggleFavorite }) {
  if (items.length === 0) {
    return <p>Nothing matches this filter.</p>;
  }

  return (
    <div className="item-list">
      {items.map(item => (
        <ItemCard
          key={item.id}
          item={item}
          isFavorite={favoriteIds.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}