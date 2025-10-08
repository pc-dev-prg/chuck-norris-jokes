import { useQuery } from '@tanstack/react-query';
import { fetchRandomJoke } from '../services/api';

export const useRandomJoke = () => {
  return useQuery({
    queryKey: ['randomJoke'], // Unikátní klíč pro tento dotaz
    queryFn: fetchRandomJoke, // Funkce, která data načte
  });
};
