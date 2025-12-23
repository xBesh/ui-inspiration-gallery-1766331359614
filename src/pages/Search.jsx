import { useApp } from '../context/AppContext';
import MasonryGrid from '../components/MasonryGrid';
import CategoryFilter from '../components/CategoryFilter';

export default function Search() {
  const { searchQuery, getFilteredDesigns } = useApp();
  const filteredDesigns = getFilteredDesigns();

  return (
    <div className="min-h-screen bg-gray-50">
      <CategoryFilter />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {searchQuery ? `Search results for "${searchQuery}"` : 'All Designs'}
          </h1>
          <p className="text-gray-600">
            Found <span className="font-semibold text-gray-900">{filteredDesigns.length}</span> designs
          </p>
        </div>

        {/* Results Grid */}
        <MasonryGrid designs={filteredDesigns} />
      </main>
    </div>
  );
}