import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '../services/api';

export function useCategories() {
  const { data: categories, isLoading: areCategoriesLoading } = useQuery<
    string[],
    Error
  >({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    refetchOnWindowFocus: false,
  });

  return { categories, areCategoriesLoading };
}