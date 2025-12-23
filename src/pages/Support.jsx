import React, { useState } from 'react';
import { Mail, MessageSquare, Book, HelpCircle, Search, Send, CheckCircle } from 'lucide-react';

export default function Support() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const categories = [
    { id: 'all', name: 'All Topics', icon: Book },
    { id: 'account', name: 'Account & Login', icon: HelpCircle },
    { id: 'gallery', name: 'Gallery Features', icon: MessageSquare },
    { id: 'technical', name: 'Technical Issues', icon: Mail }
  ];

  const faqs = [
    {
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Currently, the UI Inspiration Gallery is open to all visitors without requiring an account. You can browse and explore all design examples freely. Account features may be added in future updates for saving favorites and creating collections.'
    },
    {
      category: 'gallery',
      question: 'How do I search for specific UI designs?',
      answer: 'Use the search bar at the top of the gallery page. You can search by keywords, design type, or component name. You can also filter designs by category using the navigation menu.'
    },
    {
      category: 'gallery',
      question: 'Can I download the design examples?',
      answer: 'The gallery is intended for inspiration purposes. Individual design examples may have different usage rights. Please check the specific design details page for licensing and usage information.'
    },
    {
      category: 'gallery',
      question: 'How often is new content added?',
      answer: 'We regularly update the gallery with new UI design examples. Check back frequently or follow our updates to see the latest additions to the collection.'
    },
    {
      category: 'technical',
      question: 'The gallery is not loading properly. What should I do?',
      answer: 'Try refreshing your browser, clearing your cache, or using a different browser. The gallery works best on modern browsers like Chrome, Firefox, Safari, or Edge. If issues persist, please contact support.'
    },
    {
      category: 'technical',
      question: 'Is the gallery mobile-friendly?',
      answer: 'Yes! The UI Inspiration Gallery is fully responsive and optimized for mobile devices, tablets, and desktops. You can browse designs comfortably on any device.'
    },
    {
      category: 'gallery',
      question: 'Can I submit my own UI designs?',
      answer: 'We appreciate your interest! Design submission features may be added in the future. For now, you can contact us through the form below to discuss potential contributions.'
    },
    {
      category: 'technical',
      question: 'What browsers are supported?',
      answer: 'The gallery supports all modern browsers including Chrome (v90+), Firefox (v88+), Safari (v14+), and Edge (v90+). For the best experience, please keep your browser updated.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send the form data to a backend
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleInputChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              How can we help you?
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Find answers to common questions or get in touch with our team
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Links */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Quick Links</h3>
                <div className="space-y-2">
                  <a href="#contact" className="block text-sm text-blue-600 hover:text-blue-700">
                    Contact Support
                  </a>
                  <a href="/" className="block text-sm text-blue-600 hover:text-blue-700">
                    Back to Gallery
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - FAQs */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h2>

              {filteredFaqs.length === 0 ? (
                <div className="text-center py-12">
                  <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No results found. Try a different search term.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredFaqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-start gap-2">
                        <HelpCircle className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 leading-relaxed ml-7">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Contact Form */}
            <div id="contact" className="bg-white rounded-lg shadow-sm p-8 mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Still need help?
              </h2>
              <p className="text-gray-600 mb-6">
                Send us a message and we'll get back to you as soon as possible.
              </p>

              {formSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-green-900 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-green-700">
                    We've received your message and will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={contactForm.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={contactForm.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={contactForm.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={contactForm.message}
                      onChange={handleInputChange}
                      required
                      rows="6"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      placeholder="Tell us more about your question or issue..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}