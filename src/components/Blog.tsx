import { useState } from 'react';
import { Calendar, Clock, ArrowRight, TrendingUp, Lightbulb, Target, X } from 'lucide-react';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [showAll, setShowAll] = useState(false);

  const blogPosts = [
    {
      icon: TrendingUp,
      title: '10 Digital Marketing Trends to Watch in 2025',
      excerpt: 'Stay ahead of the curve with these emerging strategies that are reshaping the digital marketing landscape.',
      content: `Digital marketing in 2025 is evolving faster than ever. AI-driven personalization, voice search optimization, and the rise of privacy-first analytics are changing the way brands connect with audiences.`,
      date: 'Oct 15, 2025',
      readTime: '5 min read',
      category: 'Digital Marketing',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Lightbulb,
      title: 'How to Build a Brand Identity That Converts',
      excerpt: 'Learn the essential elements of creating a memorable brand that resonates with your target audience and drives sales.',
      content: `A strong brand identity isn’t just a logo — it’s the promise, the tone, and the feeling you evoke. Consistency across platforms, storytelling, and emotional connection are key.`,
      date: 'Oct 10, 2025',
      readTime: '7 min read',
      category: 'Branding',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'SEO Secrets: From Page 4 to Position 1',
      excerpt: 'Discover the proven techniques we used to boost our clients from obscurity to the top of search results.',
      content: `SEO success in 2025 means optimizing for search intent, not just keywords. With Google’s AI updates, user engagement metrics play a huge role in ranking.`,
      date: 'Oct 5, 2025',
      readTime: '6 min read',
      category: 'SEO',
      image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: TrendingUp,
      title: 'The Ultimate Guide to Social Media ROI',
      excerpt: 'Stop guessing and start measuring. Here is how to track and improve your social media return on investment.',
      content: `To measure true ROI, go beyond likes and follows — track conversions, customer lifetime value, and the impact of engagement on brand perception.`,
      date: 'Sep 28, 2025',
      readTime: '8 min read',
      category: 'Social Media',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Lightbulb,
      title: 'UI/UX Design Principles That Boost Conversions',
      excerpt: 'Small design changes can lead to massive improvements. Learn which UI/UX principles matter most.',
      content: `Clarity, contrast, and flow are the top UX drivers. Test your layouts continuously — the smallest tweak in button placement can impact conversion rates.`,
      date: 'Sep 20, 2025',
      readTime: '6 min read',
      category: 'Design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'Automation Tools Every Marketer Needs',
      excerpt: 'Save time and scale faster with these essential automation tools that streamline your marketing workflow.',
      content: `Automation lets you scale faster and smarter. Tools like HubSpot, Zapier, and Notion AI can help unify your marketing, analytics, and communication.`,
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      category: 'Automation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'Automation Tools Every Marketer Needs',
      excerpt: 'Save time and scale faster with these essential automation tools that streamline your marketing workflow.',
      content: `Automation lets you scale faster and smarter. Tools like HubSpot, Zapier, and Notion AI can help unify your marketing, analytics, and communication.`,
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      category: 'Automation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'Automation Tools Every Marketer Needs',
      excerpt: 'Save time and scale faster with these essential automation tools that streamline your marketing workflow.',
      content: `Automation lets you scale faster and smarter. Tools like HubSpot, Zapier, and Notion AI can help unify your marketing, analytics, and communication.`,
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      category: 'Automation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'Automation Tools Every Marketer Needs',
      excerpt: 'Save time and scale faster with these essential automation tools that streamline your marketing workflow.',
      content: `Automation lets you scale faster and smarter. Tools like HubSpot, Zapier, and Notion AI can help unify your marketing, analytics, and communication.`,
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      category: 'Automation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'Automation Tools Every Marketer Needs',
      excerpt: 'Save time and scale faster with these essential automation tools that streamline your marketing workflow.',
      content: `Automation lets you scale faster and smarter. Tools like HubSpot, Zapier, and Notion AI can help unify your marketing, analytics, and communication.`,
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      category: 'Automation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'Automation Tools Every Marketer Needs',
      excerpt: 'Save time and scale faster with these essential automation tools that streamline your marketing workflow.',
      content: `Automation lets you scale faster and smarter. Tools like HubSpot, Zapier, and Notion AI can help unify your marketing, analytics, and communication.`,
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      category: 'Automation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Target,
      title: 'Automation Tools Every Marketer Needs',
      excerpt: 'Save time and scale faster with these essential automation tools that streamline your marketing workflow.',
      content: `Automation lets you scale faster and smarter. Tools like HubSpot, Zapier, and Notion AI can help unify your marketing, analytics, and communication.`,
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      category: 'Automation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    
  ];

  const displayedPosts = showAll ? blogPosts : blogPosts.slice(0, 3);

  const handleOpenModal = (post: any) => setSelectedPost(post);
  const handleCloseModal = () => setSelectedPost(null);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-black">
      <div className="max-w-7xl mx-auto space-y-16 w-full">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Latest <span className="gradient-text">Insights</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Expert tips, strategies, and trends to help you succeed in the digital world.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedPosts.map((post, index) => {
            const Icon = post.icon;
            return (
              <article
                key={index}
                onClick={() => handleOpenModal(post)}
                className="group rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 overflow-hidden cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center space-x-4 text-sm text-white/40">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                        <Icon className="w-5 h-5 text-blue-500" />
                      </div>
                      <h3 className="text-xl font-bold group-hover:text-blue-500 transition-colors leading-tight">
                        {post.title}
                      </h3>
                    </div>

                    <p className="text-white/60 leading-relaxed text-sm">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-blue-500 font-semibold group-hover:space-x-3 transition-all">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All / Collapse Button */}
        <div className="text-center pt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="group px-8 py-4 bg-transparent border-2 border-white/20 text-white font-semibold rounded-lg hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 flex items-center space-x-2 mx-auto"
          >
            <span>{showAll ? 'Show Less' : 'View All Articles'}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Popup Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={handleCloseModal}
        >
          <div
            className="relative max-w-2xl w-full bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-white/10 shadow-2xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />

            <div className="flex items-center space-x-3 text-sm text-white/40 mb-4">
              <Calendar className="w-4 h-4" />
              <span>{selectedPost.date}</span>
              <Clock className="w-4 h-4 ml-4" />
              <span>{selectedPost.readTime}</span>
            </div>

            <h3 className="text-3xl font-bold mb-4 text-blue-400">{selectedPost.title}</h3>
            <p className="text-white/80 leading-relaxed">{selectedPost.content}</p>
          </div>
        </div>
      )}

      {/* Inline animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </section>
  );
}
