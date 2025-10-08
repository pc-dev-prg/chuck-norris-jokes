import { useState, useEffect } from 'react';
import { useJokes, useCategories } from './hooks';
import { JokeCard } from './components/JokeCard';
import { CategorySelector } from './components/CategorySelector';
import { SearchForm } from './components/SearchForm';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const {
    joke,
    isJokeLoading,
    isJokeError,
    refetchJoke,
    jokeMutation,
    searchMutation,
  } = useJokes();
  const { categories, areCategoriesLoading } = useCategories();

  useEffect(() => {
    if (searchMutation.isSuccess) {
      setSearchError(
        searchMutation.data?.total === 0
          ? 'No joke found for this search. Try something else!'
          : null
      );
    }
  }, [searchMutation.isSuccess, searchMutation.data]);

  useEffect(() => {
    if (searchMutation.isError) {
      setSearchError('Failed to search for jokes. Please try again.');
    }
  }, [searchMutation.isError]);

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setSearchError(null);
    jokeMutation.mutate(category);
  };

  const handleGetRandomJoke = () => {
    setSelectedCategory(null);
    setSearchError(null);
    if (selectedCategory) {
      refetchJoke();
    } else {
      jokeMutation.mutate(undefined);
    }
  };

  const handleSearch = (query: string) => {
    setSelectedCategory(null);
    searchMutation.mutate(query);
  };

  const isLoading =
    isJokeLoading || jokeMutation.isPending || searchMutation.isPending;
  const isError =
    isJokeError || jokeMutation.isError || searchMutation.isError;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Chuck Norris Jokes
        </h1>
        <p className="mt-2 text-lg text-gray-400">
          The Ultimate Source of Infinite Wisdom
        </p>
      </header>

      <main className="flex w-full max-w-3xl flex-col items-center gap-6">
        {searchError && (
          <div
            className="w-full rounded-md border-l-4 border-yellow-500 bg-yellow-800 p-4 text-yellow-100"
            role="alert"
          >
            <p className="font-bold">Heads up!</p>
            <p>{searchError}</p>
          </div>
        )}

        <div className="flex min-h-80 w-full items-center justify-center rounded-lg bg-gray-800 p-6 shadow-lg">
          {isLoading ? (
            <div className="text-xl">Loading a joke...</div>
          ) : isError && !searchError ? (
            <div className="text-xl text-red-500">
              Failed to load a joke. Please try again.
            </div>
          ) : joke ? (
            <JokeCard joke={joke} />
          ) : (
            <div className="text-xl text-gray-400">
              Your joke will appear here!
            </div>
          )}
        </div>

        <SearchForm
          onSearch={handleSearch}
          isSearching={searchMutation.isPending}
        />

        <button
          onClick={handleGetRandomJoke}
          disabled={isLoading}
          className="w-full max-w-md rounded-full bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-500"
        >
          Get Another Random Joke
        </button>

        <div className="mt-6 w-full border-t border-gray-700 pt-8">
          <p className="mb-4 text-center text-lg text-gray-400">
            Or get a joke by category:
          </p>
          <CategorySelector
            categories={categories}
            onSelectCategory={handleSelectCategory}
            isLoading={areCategoriesLoading}
            selectedCategory={selectedCategory}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
