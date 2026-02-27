import { useEffect, useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";
import type { Gif } from "../interfaces/gif.interface";

// const gifsCache: Record<string, Gif[]> = {};
const STORAGE_KEY = "previousTerms";

export const useGifs = () => {
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setPreviousTerms] = useState<string[]>(() => {
    
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const gifsCache = useRef<Record<string, Gif[]>>({});

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(previousTerms));
  }, [previousTerms])

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }
    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
    handleSearch(term);
  };

  const handleSearch = async (query: string = "") => {
    query = query.trim().toLowerCase();
    if (query.length === 0) return;

    if (!previousTerms.includes(query)) {
      setPreviousTerms([query, ...previousTerms].slice(0, 8));
    }

    const gifs = await getGifsByQuery(query);
    setGifs(gifs);

    gifsCache.current[query] = gifs;
  };
  return {
    gifs,
    previousTerms,
    handleTermClicked,
    handleSearch,
  };
};
