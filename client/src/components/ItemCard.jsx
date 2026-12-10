export default function ItemCard({ item, isFavorite, onToggleFavorite }) {
  return (
    <article className="item-card">
      {item.image && (
        <img
          className="item-image"
          src={item.image}
          alt={`Game art for ${item.title}`}
        />
      )}

      <h2>{item.title}</h2>
      <p>{item.description}</p>
      <p>Category: {item.category}</p>
      <p>Rating: {item.rating}/10</p>

      {item.link && (
        <p>
          <a href={item.link} target="_blank" rel="noreferrer">
            Steam Page
          </a>
        </p>
      )}

      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(item.id)}
      >
        {isFavorite ? "★ Favorited" : "☆ Favorite"}
      </button>
    </article>
  );
}