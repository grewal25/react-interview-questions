import { ChangeEvent, useState } from "react";

export default function MovieFilterSorting() {
  const movies = [
    { title: "Inception", genre: "Action", releaseYear: 2010 },
    { title: "The Dark Knight", genre: "Action", releaseYear: 2008 },
    { title: "The Hangover", genre: "Comedy", releaseYear: 2009 },
    { title: "Parasite", genre: "Drama", releaseYear: 2019 },
    { title: "Superbad", genre: "Comedy", releaseYear: 2007 },
    { title: "Interstellar", genre: "Sci-Fi", releaseYear: 2014 },
    { title: "The Godfather", genre: "Crime", releaseYear: 1972 },
    { title: "Forrest Gump", genre: "Drama", releaseYear: 1994 },
    { title: "Gladiator", genre: "Action", releaseYear: 2000 },
    { title: "Step Brothers", genre: "Comedy", releaseYear: 2008 },
  ];

  const [filterGenre, setFilterGenre] = useState("");
  const [sortOption, setSortOption] = useState("title");

  const filteredMovies = movies.filter((movie) => {
    // this will filter the movies based of genre user selected
    if (filterGenre) {
      return movie.genre === filterGenre;
    }
    return true;
  });

  const sortedMovies = [...filteredMovies].sort((a, b) => {
    console.log("ppp", filteredMovies);
    if (sortOption === "title") {
      return a.title.localeCompare(b.title);
    } else {
      return a.releaseYear - b.releaseYear;
    }
  });

  const handleFilterChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setFilterGenre(event.target.value);
  };

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSortOption(event.target.value);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-lg rounded-lg">
      <div className="text-xl text-center capitalize p-4">
        sort and filter movies
      </div>
      <div className="flex flex-col gap-4 mb-6">
        <select
          value={filterGenre}
          onChange={handleFilterChange}
          className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
        </select>

        <select
          value={sortOption}
          onChange={handleSortChange}
          className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="title">Sort by Title</option>
          <option value="releaseYear">Sort by Release Year</option>
        </select>
      </div>

      <ul className="space-y-2">
        {sortedMovies.map((movie) => (
          <li
            key={movie.title}
            className="p-3 bg-gray-50 border rounded-md hover:bg-gray-100 transition"
          >
            <span className="font-semibold">{movie.title}</span>,{" "}
            {movie.releaseYear},{" "}
            <span className="italic text-gray-600">{movie.genre}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
