import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Badge from '@/Components/ui/Badge';
import { cn } from '@/lib/utils';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) { setInView(true); obs.disconnect(); }
            },
            { threshold },
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, inView];
}

function AnimatedSection({ children, className = '', animation = 'animate-fade-in-up', delay = '' }) {
    const [ref, inView] = useInView();
    return (
        <div ref={ref} className={`${inView ? `${animation} ${delay}` : 'opacity-0'} ${className}`}>
            {children}
        </div>
    );
}

const CATEGORIES = ['All', 'Travel Tips', 'Local Attractions', 'Hotel News', 'Food & Dining', 'Events'];

const POPULAR_POSTS = [
    { id: 101, title: 'Top 10 Things to Do in the City This Season', category: 'Local Attractions', date: 'Mar 12, 2026', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=200&h=200&fit=crop' },
    { id: 102, title: 'A Culinary Journey: Our Chef\'s Tasting Menu Experience', category: 'Food & Dining', date: 'Feb 28, 2026', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&h=200&fit=crop' },
    { id: 103, title: 'Wellness Retreats: Rejuvenate Body and Mind', category: 'Travel Tips', date: 'Feb 15, 2026', image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=200&h=200&fit=crop' },
    { id: 104, title: 'Behind the Scenes: A Day in Housekeeping', category: 'Hotel News', date: 'Jan 30, 2026', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=200&h=200&fit=crop' },
];

const CATEGORY_COUNTS = {
    'Travel Tips': 8,
    'Local Attractions': 6,
    'Hotel News': 5,
    'Food & Dining': 7,
    'Events': 4,
};

const TAGS_CLOUD = ['Luxury Travel', 'Fine Dining', 'City Guide', 'Wellness', 'Business Travel', 'Romantic Getaway', 'Family Vacation', 'Spa', 'Architecture', 'Nightlife', 'Shopping', 'Culture', 'History', 'Photography', 'Wine Tasting'];

const POSTS = [
    {
        id: 1,
        title: 'Hidden Gems: Exploring the City\'s Best Kept Secrets',
        excerpt: 'Step off the beaten path and discover the charming alleyways, boutique galleries, and family-run trattorias that give our city its authentic soul.',
        category: 'Local Attractions',
        tags: ['City Guide', 'Culture', 'Photography'],
        author: 'Sofia Reyes',
        authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
        date: 'July 22, 2026',
        readTime: '6 min read',
        featured: true,
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=500&fit=crop',
    },
    {
        id: 2,
        title: 'The Art of Afternoon Tea: A Timeless Tradition',
        excerpt: 'Experience the elegance of afternoon tea at our hotel, where delicate pastries, premium teas, and impeccable service converge in a daily ritual.',
        category: 'Food & Dining',
        tags: ['Fine Dining', 'Luxury Travel', 'Wine Tasting'],
        author: 'Pierre Dubois',
        authorAvatar: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=100&h=100&fit=crop&crop=face',
        date: 'July 18, 2026',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop',
    },
    {
        id: 3,
        title: '5 Essential Packing Tips for the Discerning Traveler',
        excerpt: 'Travel in style with our expert packing guide designed to keep you prepared, polished, and stress-free from check-in to checkout.',
        category: 'Travel Tips',
        tags: ['Luxury Travel', 'Business Travel'],
        author: 'Marcus Sterling',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        date: 'July 12, 2026',
        readTime: '4 min read',
        image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=500&fit=crop',
    },
    {
        id: 4,
        title: 'Introducing Our New Presidential Suite',
        excerpt: 'We are thrilled to unveil our newly reimagined Presidential Suite, a pinnacle of luxury living that redefines the standards of opulent accommodation.',
        category: 'Hotel News',
        tags: ['Luxury Travel', 'Architecture'],
        author: 'Eleanor Vance',
        authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
        date: 'July 8, 2026',
        readTime: '7 min read',
        featured: true,
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop',
    },
    {
        id: 5,
        title: 'Summer Music Festival: Your Ultimate Guide',
        excerpt: 'The city comes alive this summer with an incredible lineup of music festivals. Here is everything you need to know to plan your perfect musical getaway.',
        category: 'Events',
        tags: ['Nightlife', 'Culture'],
        author: 'Carlos Mendez',
        authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
        date: 'July 5, 2026',
        readTime: '8 min read',
        image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=500&fit=crop',
    },
    {
        id: 6,
        title: 'Spa Secrets: Achieving the Ultimate Relaxation',
        excerpt: 'Our wellness director shares insider tips on how to maximize your spa experience, from choosing the right treatment to building the perfect spa day itinerary.',
        category: 'Travel Tips',
        tags: ['Wellness', 'Spa', 'Luxury Travel'],
        author: 'Naomi Chen',
        authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
        date: 'June 28, 2026',
        readTime: '6 min read',
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=500&fit=crop',
    },
    {
        id: 7,
        title: 'A Food Lover\'s Guide to the City\'s Best Markets',
        excerpt: 'From fresh produce to artisanal cheeses, explore the vibrant food markets that define our city\'s culinary landscape and inspire our chef\'s creations.',
        category: 'Food & Dining',
        tags: ['Fine Dining', 'City Guide', 'Wine Tasting'],
        author: 'Yuki Tanaka',
        authorAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&h=100&fit=crop&crop=face',
        date: 'June 20, 2026',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=500&fit=crop',
    },
    {
        id: 8,
        title: 'Sustainable Luxury: Our Commitment to the Environment',
        excerpt: 'Discover the eco-friendly initiatives we have implemented across our property, proving that luxury and sustainability can coexist beautifully.',
        category: 'Hotel News',
        tags: ['Luxury Travel', 'Architecture'],
        author: 'Rachel Kim',
        authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        date: 'June 15, 2026',
        readTime: '6 min read',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=500&fit=crop',
    },
    {
        id: 9,
        title: 'Planning the Perfect Romantic Weekend Getaway',
        excerpt: 'Whether celebrating an anniversary or simply escaping the everyday, our curated guide helps you craft an unforgettable romantic retreat.',
        category: 'Travel Tips',
        tags: ['Romantic Getaway', 'Luxury Travel'],
        author: 'Amara Okafor',
        authorAvatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&h=100&fit=crop&crop=face',
        date: 'June 10, 2026',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=500&fit=crop',
    },
];

export default function Blog() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

    const filtered = POSTS.filter((post) => {
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
        const matchesSearch = !searchQuery.trim() ||
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const featuredPosts = filtered.filter((p) => p.featured);
    const regularPosts = filtered.filter((p) => !p.featured);

    return (
        <PublicLayout title="Our Blog">
            <Head title="Our Blog" />

            <section className="relative min-h-[60vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1920&h=1080&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-35 animate-hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Insights & Stories</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
                            Our{' '}
                            <span className="text-gold-sage">Blog</span>
                        </h1>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                            Discover travel inspiration, local insights, and behind-the-scenes stories from our team.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-16 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-3 lg:gap-12">
                        <div className="lg:col-span-2">
                            <AnimatedSection className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                                <div className="flex flex-wrap gap-2">
                                    {CATEGORIES.map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className={cn(
                                                'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
                                                activeCategory === cat
                                                    ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
                                                    : 'bg-white text-muted border border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue',
                                            )}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </AnimatedSection>

                            <AnimatedSection className="relative mb-10">
                                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search articles..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-sm text-charcoal placeholder-muted/50 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all shadow-sm"
                                />
                            </AnimatedSection>

                            {featuredPosts.length > 0 && (
                                <div className="mb-12">
                                    <h3 className="font-display text-lg font-bold text-charcoal mb-6">Featured Articles</h3>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        {featuredPosts.map((post, i) => (
                                            <AnimatedSection key={post.id} delay={`delay-${(i + 1) * 200}`}>
                                                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:shadow-xl hover:shadow-brand-blue/5 hover:-translate-y-1 transition-all duration-500 h-full">
                                                    <div className="relative h-52 overflow-hidden">
                                                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                                                        <div className="absolute top-4 left-4">
                                                            <Badge variant="info">{post.category}</Badge>
                                                        </div>
                                                    </div>
                                                    <div className="p-6">
                                                        <div className="flex items-center gap-3 text-xs text-muted mb-3">
                                                            <span>{post.date}</span>
                                                            <span className="w-1 h-1 rounded-full bg-muted/40" />
                                                            <span>{post.readTime}</span>
                                                        </div>
                                                        <h3 className="font-display text-lg font-bold text-charcoal mb-2 group-hover:text-brand-blue transition-colors line-clamp-2">{post.title}</h3>
                                                        <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-2">
                                                                <img src={post.authorAvatar} alt={post.author} className="w-7 h-7 rounded-full object-cover" />
                                                                <span className="text-xs font-medium text-charcoal">{post.author}</span>
                                                            </div>
                                                            <Link href="#" className="text-xs font-semibold text-brand-blue hover:underline flex items-center gap-1">
                                                                Read More
                                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                                            </Link>
                                                        </div>
                                                        <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-gray-100">
                                                            {post.tags.map((tag) => (
                                                                <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-brand-blue/5 text-muted border border-brand-blue/10">{tag}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </AnimatedSection>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className={cn(featuredPosts.length > 0 && 'border-t border-gray-200 pt-10')}>
                                <h3 className="font-display text-lg font-bold text-charcoal mb-6">Latest Articles</h3>
                                {regularPosts.length > 0 ? (
                                    <div className="space-y-6">
                                        {regularPosts.map((post, i) => (
                                            <AnimatedSection key={post.id} delay={`delay-${(i % 6) * 100 + 100}`}>
                                                <div className="group flex flex-col sm:flex-row gap-5 bg-white rounded-2xl p-4 border border-gray-200/80 hover:shadow-lg hover:shadow-brand-blue/5 hover:-translate-y-0.5 transition-all duration-400">
                                                    <div className="relative sm:w-52 h-44 sm:h-auto overflow-hidden rounded-xl shrink-0">
                                                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                                        <div className="absolute top-3 left-3">
                                                            <Badge variant="info" className="text-[10px]">{post.category}</Badge>
                                                        </div>
                                                    </div>
                                                    <div className="flex-1 min-w-0 py-1">
                                                        <div className="flex items-center gap-3 text-xs text-muted mb-2">
                                                            <span>{post.date}</span>
                                                            <span className="w-1 h-1 rounded-full bg-muted/40" />
                                                            <span>{post.readTime}</span>
                                                        </div>
                                                        <h3 className="font-display text-lg font-bold text-charcoal mb-1.5 group-hover:text-brand-blue transition-colors line-clamp-1">{post.title}</h3>
                                                        <p className="text-muted text-sm leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
                                                        <div className="flex items-center justify-between flex-wrap gap-2">
                                                            <div className="flex items-center gap-2">
                                                                <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full object-cover" />
                                                                <span className="text-xs font-medium text-charcoal">{post.author}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <div className="hidden sm:flex gap-1">
                                                                    {post.tags.slice(0, 2).map((tag) => (
                                                                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-brand-blue/5 text-muted border border-brand-blue/10">{tag}</span>
                                                                    ))}
                                                                </div>
                                                                <Link href="#" className="text-xs font-semibold text-brand-blue hover:underline flex items-center gap-1">
                                                                    Read More
                                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </AnimatedSection>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-16">
                                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-blue/5 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" /></svg>
                                        </div>
                                        <p className="text-muted text-sm mb-1">No articles found for this category.</p>
                                        <button onClick={() => { setActiveCategory('All'); setSearchQuery(''); }} className="text-sm text-brand-blue font-semibold hover:underline">Reset filters</button>
                                    </div>
                                )}
                            </div>

                            <AnimatedSection className="mt-12 flex items-center justify-center gap-2">
                                {[1, 2, 3, '...', 8, 9].map((page, i) => (
                                    <button
                                        key={i}
                                        className={cn(
                                            'w-10 h-10 rounded-xl text-sm font-medium transition-all duration-300',
                                            page === 1
                                                ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20'
                                                : typeof page === 'number'
                                                    ? 'bg-white text-muted border border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue'
                                                    : 'text-muted cursor-default',
                                        )}
                                    >
                                        {page}
                                    </button>
                                ))}
                                <button className="w-10 h-10 rounded-xl text-sm font-medium bg-white text-muted border border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue transition-all">
                                    <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                                </button>
                            </AnimatedSection>
                        </div>

                        <aside className="mt-12 lg:mt-0 space-y-8">
                            <AnimatedSection className="bg-white rounded-2xl p-6 border border-gray-200/80">
                                <h3 className="font-display text-base font-bold text-charcoal mb-5">Popular Posts</h3>
                                <div className="space-y-4">
                                    {POPULAR_POSTS.map((post) => (
                                        <Link key={post.id} href="#" className="group flex gap-3 items-start">
                                            <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden">
                                                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs text-muted/60">{post.date}</p>
                                                <h4 className="text-sm font-medium text-charcoal group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug mt-0.5">{post.title}</h4>
                                                <span className="text-[10px] text-brand-blue font-medium">{post.category}</span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </AnimatedSection>

                            <AnimatedSection className="bg-white rounded-2xl p-6 border border-gray-200/80" delay="delay-200">
                                <h3 className="font-display text-base font-bold text-charcoal mb-5">Categories</h3>
                                <div className="space-y-2.5">
                                    {Object.entries(CATEGORY_COUNTS).map(([cat, count]) => (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className={cn(
                                                'w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-all duration-300',
                                                activeCategory === cat
                                                    ? 'bg-brand-blue/5 text-brand-blue font-semibold'
                                                    : 'text-muted hover:bg-brand-blue/5 hover:text-charcoal',
                                            )}
                                        >
                                            <span>{cat}</span>
                                            <span className={cn(
                                                'text-xs px-2 py-0.5 rounded-full',
                                                activeCategory === cat ? 'bg-brand-blue text-white' : 'bg-gray-100 text-muted',
                                            )}>
                                                {count}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </AnimatedSection>

                            <AnimatedSection className="bg-white rounded-2xl p-6 border border-gray-200/80" delay="delay-300">
                                <h3 className="font-display text-base font-bold text-charcoal mb-5">Tags</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {TAGS_CLOUD.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-blue/5 text-muted border border-brand-blue/10 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 cursor-pointer"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </AnimatedSection>

                            <AnimatedSection className="bg-gradient-to-br from-brand-blue to-accent-blue rounded-2xl p-6 text-white" delay="delay-400">
                                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                                </div>
                                <h3 className="font-display text-lg font-bold mb-2">Subscribe to Our Newsletter</h3>
                                <p className="text-sm text-white/70 mb-4">Get the latest stories and exclusive offers delivered to your inbox.</p>
                                {newsletterSubmitted ? (
                                    <div className="flex items-center gap-2 text-gold-sage text-sm font-semibold">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                        Thank you for subscribing!
                                    </div>
                                ) : (
                                    <div className="flex gap-2">
                                        <input
                                            type="email"
                                            placeholder="Your email"
                                            value={newsletterEmail}
                                            onChange={(e) => setNewsletterEmail(e.target.value)}
                                            className="flex-1 rounded-xl px-3.5 py-2.5 text-sm text-charcoal placeholder-muted/50 focus:outline-none focus:ring-2 focus:ring-gold-sage/40 bg-white/90"
                                        />
                                        <button
                                            onClick={() => { if (newsletterEmail) setNewsletterSubmitted(true); }}
                                            className="shrink-0 bg-gold-sage text-charcoal px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.75 12.75 12 21l8.25-8.25L18 12M12 2.25l-8.25 8.25L12 18.75l8.25-8.25L12 2.25z" /></svg>
                                        </button>
                                    </div>
                                )}
                            </AnimatedSection>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-brand-blue relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold-sage/8 blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Have a Story to Share?</h2>
                        <p className="mt-3 text-brand-blue-light/80 max-w-xl mx-auto">
                            We love hearing from our guests. Share your experience and you might be featured in our next blog post.
                        </p>
                        <div className="mt-8">
                            <Link
                                href={route('public.contact')}
                                className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-lg shadow-gold-sage/20 hover:-translate-y-0.5"
                            >
                                Share Your Story
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.75 12.75 12 21l8.25-8.25L18 12M12 2.25l-8.25 8.25L12 18.75l8.25-8.25L12 2.25z" /></svg>
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </PublicLayout>
    );
}
