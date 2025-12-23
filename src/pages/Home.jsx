import { useApp } from '../context/AppContext';
import CategoryFilter from '../components/CategoryFilter';
import MasonryGrid from '../components/MasonryGrid';

export default function Home() {
  const { getFilteredDesigns, loading } = useApp();
  const filteredDesigns = getFilteredDesigns();

  return (
    <div className="min-h-screen bg-gray-50">
      <CategoryFilter />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Discover the world's top designers
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore thousands of inspiring designs from talented creators around the globe
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          </div>
        ) : (
          <>
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredDesigns.length}</span> designs
              </p>
            </div>

            {/* Masonry Grid */}
            <MasonryGrid designs={filteredDesigns} />
          </>
        )}
      </main>
    </div>
  );
}