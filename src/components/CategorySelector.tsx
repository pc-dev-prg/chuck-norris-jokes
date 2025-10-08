interface CategorySelectorProps {
  categories?: string[];
  onSelectCategory: (category: string) => void;
  isLoading: boolean;
  selectedCategory?: string | null;
}

export const CategorySelector = ({
  categories,
  onSelectCategory,
  isLoading,
  selectedCategory,
}: CategorySelectorProps) => {
  if (isLoading) {
    return <div>Loading categories...</div>;
  }

  return (
    <div className="mt-8 flex flex-wrap justify-center gap-2">
      {categories?.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`transform rounded-full px-4 py-2 font-semibold text-white shadow-md transition-all duration-200 hover:scale-105 ${
            selectedCategory === category
              ? 'bg-blue-600 ring-2 ring-blue-400'
              : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          {/* První písmeno velké */}
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </button>
      ))}
    </div>
  );
};
