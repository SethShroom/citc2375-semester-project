import { useState } from "react";

export default function AddItem({ onAddItem }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const newItem = {
      id: Date.now(),
      title: title.trim(),
      category: category.trim(),
      description: description.trim(),
      rating: Number(rating),
      link: link.trim(),
      image: image.trim()
    };

    onAddItem(newItem);

    setTitle("");
    setCategory("");
    setDescription("");
    setRating("");
    setLink("");
    setImage("");
  }

  return (
    <main className="content-width">
      <h2>Add a game</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          required
          value={title}
          onChange={event => setTitle(event.target.value)}
        />

        <label htmlFor="category">Category</label>
        <input
          id="category"
          required
          value={category}
          onChange={event => setCategory(event.target.value)}
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          required
          value={description}
          onChange={event => setDescription(event.target.value)}
        />

        <label htmlFor="rating">Rating (1–10)</label>
        <input
          id="rating"
          type="number"
          min="1"
          max="10"
          required
          value={rating}
          onChange={event => setRating(event.target.value)}
        />

        <label htmlFor="link">Steam page URL</label>
        <input
          id="link"
          type="url"
          value={link}
          onChange={event => setLink(event.target.value)}
        />

        <label htmlFor="image">Image path</label>
        <input
          id="image"
          value={image}
          placeholder="/images/game.jpg"
          onChange={event => setImage(event.target.value)}
        />

        <button type="submit">Add game</button>
      </form>
    </main>
  );
}