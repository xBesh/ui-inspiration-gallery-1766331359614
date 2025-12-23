import { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [designs, setDesigns] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Categories
  const categories = [
    'all',
    'Web Design',
    'Mobile App',
    'Illustration',
    'Typography',
    'Branding',
    'Animation'
  ];

  // Initialize data
  useEffect(() => {
    storage.initializeSampleData();
    loadDesigns();
  }, []);

  const loadDesigns = () => {
    setLoading(true);
    try {
      const allDesigns = storage.getDesigns();
      setDesigns(allDesigns);
    } catch (error) {
      console.error('Error loading designs:', error);
    } finally {
      setLoading(false);
    }
  };

  const addDesign = (designData) => {
    const newDesign = storage.addDesign(designData);
    setDesigns(prev => [newDesign, ...prev]);
    return newDesign;
  };

  const updateDesign = (id, updates) => {
    const updated = storage.updateDesign(id, updates);
    if (updated) {
      setDesigns(prev => prev.map(d => d.id === id ? updated : d));
    }
    return updated;
  };

  const deleteDesign = (id) => {
    storage.deleteDesign(id);
    setDesigns(prev => prev.filter(d => d.id !== id));
  };

  const toggleLike = (id) => {
    const updated = storage.toggleLike(id);
    if (updated) {
      setDesigns(prev => prev.map(d => d.id === id ? updated : d));
    }
    return updated;
  };

  const incrementViews = (id) => {
    const updated = storage.incrementViews(id);
    if (updated) {
      setDesigns(prev => prev.map(d => d.id === id ? updated : d));
    }
  };

  const getFilteredDesigns = () => {
    let filtered = designs;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(d => d.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(d =>
        d.title.toLowerCase().includes(query) ||
        d.description?.toLowerCase().includes(query) ||
        d.tags?.some(tag => tag.toLowerCase().includes(query)) ||
        d.author?.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const value = {
    designs,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    loading,
    categories,
    addDesign,
    updateDesign,
    deleteDesign,
    toggleLike,
    incrementViews,
    getFilteredDesigns,
    loadDesigns
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};