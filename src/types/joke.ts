export interface Joke {
  id: string;
  value: string;
  icon_url: string;
  categories: string[];
}

export interface SearchResult {
  total: number;
  result: Joke[];
}
