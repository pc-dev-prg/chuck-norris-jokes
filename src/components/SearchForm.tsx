import { useState } from 'react';

interface SearchFormProps {
  onSearch: (query: string) => void;
  isSearching: boolean;
}

export const SearchForm = ({ onSearch, isSearching }: SearchFormProps) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 flex w-full max-w-md rounded-md shadow-lg"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a joke..."
        className="flex-grow rounded-l-md border-2 border-gray-600 bg-gray-700 p-3 text-white transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        disabled={isSearching || !query.trim()}
        className="rounded-r-md bg-blue-600 p-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-500"
      >
        {isSearching ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
};
