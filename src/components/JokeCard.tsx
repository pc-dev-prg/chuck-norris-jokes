import type { Joke } from '../types/joke';

interface JokeCardProps {
  joke: Joke;
}

export const JokeCard = ({ joke }: JokeCardProps) => {
  return (
    <div className="w-full text-center">
      <img
        src={joke.icon_url}
        alt="Chuck Norris"
        className="mx-auto mb-4 h-16 w-16 rounded-full"
      />
      <p className="text-2xl italic">"{joke.value}"</p>

      {joke.categories && joke.categories.length > 0 && (
        <div className="mt-4">
          <span className="rounded-full bg-blue-500 px-3 py-1 text-sm font-semibold text-white">
            Category: {joke.categories[0]}
          </span>
        </div>
      )}
    </div>
  );
};
