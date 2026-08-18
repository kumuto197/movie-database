import MovieCard from '@/components/MovieCard';
import type { SearchResult } from '@/types/movie';
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [movies, setMovies] = useState<SearchResult[]>([]);
  useEffect(() => {
    async function SearchMovies() {
      if (!query) return;
      const response= await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`,
    );
      const data: SearchResult[] = await response.json();
      setMovies(data);
    }
    SearchMovies();
  }, [query]);
  return (
    <main>
      <h1>Search Result</h1>
      <p>Result for "{query}" </p>
      <div>
        {movies.map((result) => (
          <MovieCard key={result.show.id} movie={result.show} />
        ))}
      </div>
    </main>
  )
}

export default Search;