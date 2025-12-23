import { Heart, Eye, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function DesignCard({ design }) {
  const { toggleLike, deleteDesign } = useApp();
  const isLiked = design.likedBy?.includes('user1') || false;

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike(design.id);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this design?')) {
      deleteDesign(design.id);
    }
  };

  return (
    <Link to={`/design/${design.id}`} className="group block masonry-item">
      <div className="card overflow-hidden">
        {/* Image */}
        <div className="relative overflow-hidden bg-gray-100 aspect-[4/3]">
          <img
            src={design.image}
            alt={design.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg backdrop-blur-sm transition-all ${
                  isLiked
                    ? 'bg-primary text-white'
                    : 'bg-white/90 text-gray-700 hover:bg-white'
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`}
                />
                <span className="font-medium">{design.likes || 0}</span>
              </button>
              
              <button
                onClick={handleDelete}
                className="p-2 bg-red-500 text-white rounded-lg backdrop-blur-sm hover:bg-red-600 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {design.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {design.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-pink-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {design.author?.charAt(0) || 'U'}
              </div>
              <span className="text-sm font-medium text-gray-700">
                {design.author || 'Anonymous'}
              </span>
            </div>
            
            <div className="flex items-center space-x-3 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-primary' : ''}`} />
                <span>{design.likes || 0}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>{design.views || 0}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          {design.tags && design.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {design.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}