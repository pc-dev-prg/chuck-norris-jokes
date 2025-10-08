import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchRandomJoke,
  fetchJokeByCategory,
  searchJokes,
} from '../services/api';
import type { Joke, SearchResult } from '../types/joke';

export function useJokes() {
  const queryClient = useQueryClient();

  const {
    data: joke,
    isLoading: isJokeLoading,
    isError: isJokeError,
    refetch: refetchJoke,
  } = useQuery<Joke, Error>({
    queryKey: ['joke'],
    queryFn: fetchRandomJoke,
    refetchOnWindowFocus: false,
  });

  const jokeMutation = useMutation<Joke, Error, string | undefined>({
    mutationFn: (category) =>
      category ? fetchJokeByCategory(category) : fetchRandomJoke(),
    onSuccess: (newJoke) => {
      queryClient.setQueryData(['joke'], newJoke);
    },
  });

  const searchMutation = useMutation<SearchResult, Error, string>({
    mutationFn: searchJokes,
    onSuccess: (data) => {
      if (data.total > 0) {
        const randomIndex = Math.floor(Math.random() * data.result.length);
        const randomJoke = data.result[randomIndex];
        queryClient.setQueryData(['joke'], randomJoke);
      } else {
        queryClient.setQueryData(['joke'], null);
      }
    },
  });

  return {
    joke,
    isJokeLoading,
    isJokeError,
    refetchJoke,
    jokeMutation,
    searchMutation,
  };
}