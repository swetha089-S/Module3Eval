import { useState } from "react";
import "../styles/navbar.css";

export default function Navbar() {
  const [search, setSearch] = useState("");

  return (
    <div className="navbar">
      <input
        placeholder="Search by name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
