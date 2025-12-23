import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Eye, ArrowLeft, Share2, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function DesignDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { designs, toggleLike, incrementViews } = useApp();
  
  const design = designs.find(d => d.id === id);

  useEffect(() => {
    if (design) {
      incrementViews(design.id);
    }
  }, [design, incrementViews]);

  if (!design) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Design not found</h2>
          <Link to="/" className="text-primary hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const isLiked = design.likedBy?.includes('user1') || false;

  const handleLike = () => {
    toggleLike(design.id);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: design.title,
        text: design.description,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = design.image;
    link.download = `${design.title.replace(/\s+/g, '-').toLowerCase()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  isLiked
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="font-medium">{design.likes || 0}</span>
              </button>
              
              <button
                onClick={handleShare}
                className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
              
              <button
                onClick={handleDownload}
                className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Design Image */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <img
            src={design.image}
            alt={design.title}
            className="w-full h-auto"
          />
        </div>

        {/* Design Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {design.title}
              </h1>
              <p className="text-lg text-gray-600 mb-4">
                {design.description}
              </p>
              
              {/* Tags */}
              {design.tags && design.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {design.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Author & Stats */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-pink-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                {design.author?.charAt(0) || 'U'}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{design.author || 'Anonymous'}</p>
                <p className="text-sm text-gray-500">{design.category}</p>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-gray-600">
              <div className="flex items-center space-x-2">
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current text-primary' : ''}`} />
                <span className="font-medium">{design.likes || 0} likes</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="w-5 h-5" />
                <span className="font-medium">{design.views || 0} views</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Designs */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">More from {design.author || 'this designer'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {designs
              .filter(d => d.id !== design.id && d.category === design.category)
              .slice(0, 3)
              .map(relatedDesign => (
                <Link
                  key={relatedDesign.id}
                  to={`/design/${relatedDesign.id}`}
                  className="card overflow-hidden group"
                >
                  <div className="relative overflow-hidden bg-gray-100 aspect-[4/3]">
                    <img
                      src={relatedDesign.image}
                      alt={relatedDesign.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                      {relatedDesign.title}
                    </h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </main>
    </div>
  );
}