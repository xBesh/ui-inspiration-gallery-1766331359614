// LocalStorage helper functions for managing designs
const STORAGE_KEY = 'designhub_designs';

export const storage = {
  // Get all designs
  getDesigns() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  // Save designs
  saveDesigns(designs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(designs));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  // Add new design
  addDesign(design) {
    const designs = this.getDesigns();
    const newDesign = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      likes: 0,
      views: 0,
      ...design
    };
    designs.unshift(newDesign);
    this.saveDesigns(designs);
    return newDesign;
  },

  // Update design
  updateDesign(id, updates) {
    const designs = this.getDesigns();
    const index = designs.findIndex(d => d.id === id);
    if (index !== -1) {
      designs[index] = { ...designs[index], ...updates };
      this.saveDesigns(designs);
      return designs[index];
    }
    return null;
  },

  // Delete design
  deleteDesign(id) {
    const designs = this.getDesigns();
    const filtered = designs.filter(d => d.id !== id);
    this.saveDesigns(filtered);
    return true;
  },

  // Get design by ID
  getDesignById(id) {
    const designs = this.getDesigns();
    return designs.find(d => d.id === id);
  },

  // Toggle like
  toggleLike(id, userId = 'user1') {
    const design = this.getDesignById(id);
    if (!design) return null;

    const likedBy = design.likedBy || [];
    const hasLiked = likedBy.includes(userId);

    if (hasLiked) {
      design.likedBy = likedBy.filter(uid => uid !== userId);
      design.likes = Math.max(0, design.likes - 1);
    } else {
      design.likedBy = [...likedBy, userId];
      design.likes = (design.likes || 0) + 1;
    }

    return this.updateDesign(id, design);
  },

  // Increment views
  incrementViews(id) {
    const design = this.getDesignById(id);
    if (!design) return null;
    design.views = (design.views || 0) + 1;
    return this.updateDesign(id, design);
  },

  // Search designs
  searchDesigns(query) {
    const designs = this.getDesigns();
    const lowerQuery = query.toLowerCase();
    return designs.filter(d => 
      d.title.toLowerCase().includes(lowerQuery) ||
      d.description?.toLowerCase().includes(lowerQuery) ||
      d.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  },

  // Filter by category
  filterByCategory(category) {
    const designs = this.getDesigns();
    if (category === 'all') return designs;
    return designs.filter(d => d.category === category);
  },

  // Initialize with sample data
  initializeSampleData() {
    const existing = this.getDesigns();
    if (existing.length > 0) return;

    const sampleDesigns = [
      {
        id: '1',
        title: 'Modern Dashboard UI',
        description: 'Clean and minimal dashboard design for analytics platform',
        category: 'Web Design',
        tags: ['dashboard', 'analytics', 'modern'],
        author: 'Sarah Johnson',
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
        likes: 234,
        views: 1520,
        likedBy: [],
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        id: '2',
        title: 'Mobile Banking App',
        description: 'Intuitive mobile banking interface with card management',
        category: 'Mobile App',
        tags: ['mobile', 'banking', 'fintech'],
        author: 'Mike Chen',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
        likes: 189,
        views: 980,
        likedBy: [],
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
      },
      {
        id: '3',
        title: 'E-commerce Product Page',
        description: 'Beautiful product showcase with smooth animations',
        category: 'Web Design',
        tags: ['ecommerce', 'product', 'shopping'],
        author: 'Emma Wilson',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        likes: 312,
        views: 2100,
        likedBy: [],
        createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
      },
      {
        id: '4',
        title: 'Social Media Feed',
        description: 'Modern social feed with stories and interactive elements',
        category: 'Mobile App',
        tags: ['social', 'feed', 'mobile'],
        author: 'Alex Turner',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
        likes: 445,
        views: 3200,
        likedBy: [],
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
      },
      {
        id: '5',
        title: 'Landing Page Hero',
        description: 'Eye-catching hero section with gradient backgrounds',
        category: 'Web Design',
        tags: ['landing', 'hero', 'gradient'],
        author: 'Lisa Park',
        image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
        likes: 567,
        views: 4100,
        likedBy: [],
        createdAt: new Date(Date.now() - 86400000 * 7).toISOString()
      },
      {
        id: '6',
        title: 'Music Player Interface',
        description: 'Sleek music player with album artwork and controls',
        category: 'Mobile App',
        tags: ['music', 'player', 'audio'],
        author: 'David Kim',
        image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop',
        likes: 223,
        views: 1450,
        likedBy: [],
        createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
      }
    ];

    this.saveDesigns(sampleDesigns);
  }
};