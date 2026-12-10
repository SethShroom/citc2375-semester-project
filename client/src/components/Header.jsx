import { Link } from "react-router";

export default function Header() {
  return (
    <>
      <header className="site-header">
        <h1>SILLY GAMES I HAVE</h1>
      </header>

      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>{" "}
        <Link to="/about">About</Link>{" "}
        <Link to="/add">Add Item</Link>
      </nav>
    </>
  );
}