import type { Joke } from '../types/joke';

export interface SearchResult {
  total: number;
  result: Joke[];
}

const API_BASE_URL = 'https://api.chucknorris.io';

export const fetchRandomJoke = async (): Promise<Joke> => {
  const response = await fetch(`${API_BASE_URL}/jokes/random`);

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};

export const fetchJokeByCategory = async (category: string): Promise<Joke> => {
  const response = await fetch(
    `${API_BASE_URL}/jokes/random?category=${category}`,
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const fetchCategories = async (): Promise<string[]> => {
  const response = await fetch(`${API_BASE_URL}/jokes/categories`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const searchJokes = async (query: string): Promise<SearchResult> => {
  const response = await fetch(`${API_BASE_URL}/jokes/search?query=${query}`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
