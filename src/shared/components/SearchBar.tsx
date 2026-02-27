import React, { useState } from "react";

interface Props {
  placeholder: string;
  onSearchClicked: (query: string) => void;
}

export const SearchBar = ({
  placeholder = "Buscar",
  onSearchClicked,
}: Props) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;
    onSearchClicked(query);
    setQuery("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="submit" onClick={handleSearch}>
        Buscar
      </button>
    </div>
  );
};
