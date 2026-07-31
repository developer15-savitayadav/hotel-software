import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import Button from '@/Components/ui/Button';
import { cn } from '@/lib/utils';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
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

const PLACEHOLDER_POST = {
    title: 'Hidden Gems: Exploring the City\'s Best Kept Secrets',
    author: 'Sofia Reyes',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    authorBio: 'Sofia Reyes is an award-winning travel writer with over 15 years of experience exploring luxury destinations worldwide. A former hotelier, she brings insider knowledge and a discerning eye to every story she tells.',
    date: 'July 22, 2026',
    category: 'Local Attractions',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&h=600&fit=crop',
    tags: ['City Guide', 'Culture', 'Photography'],
};

const RELATED_POSTS = [
    { id: 1, title: 'The Art of Afternoon Tea: A Timeless Tradition', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop', date: 'July 18, 2026', category: 'Food & Dining' },
    { id: 2, title: '5 Essential Packing Tips for the Discerning Traveler', image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400&h=250&fit=crop', date: 'July 12, 2026', category: 'Travel Tips' },
    { id: 3, title: 'Introducing Our New Presidential Suite', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=250&fit=crop', date: 'July 8, 2026', category: 'Hotel News' },
];

const COMMENTS = [
    { id: 1, name: 'Eleanor Whitfield', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face', date: 'July 23, 2026', text: 'What a wonderful article! I visited this city last spring and discovered several of these spots. The little cafe near the cathedral is indeed a hidden treasure.' },
    { id: 2, name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face', date: 'July 24, 2026', text: 'Thank you for sharing these recommendations. I will be visiting next month and will definitely add these to my itinerary. The photography tips section was especially helpful!' },
];

export default function BlogDetail({ slug }) {
    const [commentForm, setCommentForm] = useState({ name: '', email: '', comment: '' });
    const [copied, setCopied] = useState(false);

    const handleShare = (platform) => {
        const url = window.location.href;
        const text = `Check out: ${PLACEHOLDER_POST.title}`;
        const urls = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        };
        if (platform === 'copy') {
            navigator.clipboard.writeText(url).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            });
            return;
        }
        if (urls[platform]) window.open(urls[platform], '_blank', 'noopener');
    };

    return (
        <PublicLayout title={PLACEHOLDER_POST.title}>
            <Head title={PLACEHOLDER_POST.title} />

            <section className="relative min-h-[60vh] bg-charcoal overflow-hidden flex items-end">
                <div className="absolute inset-0">
                    <img src={PLACEHOLDER_POST.image} alt="" className="w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/60 to-charcoal/20" />
                </div>
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                    <AnimatedSection>
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="text-xs font-semibold text-gold-sage bg-gold-sage/10 border border-gold-sage/20 rounded-full px-3 py-1">{PLACEHOLDER_POST.category}</span>
                            <span className="text-xs text-white/50">{PLACEHOLDER_POST.readTime}</span>
                        </div>
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl">{PLACEHOLDER_POST.title}</h1>
                        <div className="flex items-center gap-4 mt-6">
                            <img src={PLACEHOLDER_POST.authorAvatar} alt={PLACEHOLDER_POST.author} className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20" />
                            <div>
                                <p className="text-white font-semibold text-sm">{PLACEHOLDER_POST.author}</p>
                                <p className="text-white/50 text-xs">{PLACEHOLDER_POST.date}</p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-12 bg-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <Link
                            href={route('public.blog')}
                            className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand-blue transition-colors mb-8"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
                            Back to Blog
                        </Link>
                    </AnimatedSection>

                    <AnimatedSection animation="animate-fade-in">
                        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm">
                            <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-charcoal prose-p:text-muted prose-p:leading-relaxed prose-a:text-brand-blue prose-strong:text-charcoal prose-blockquote:border-l-brand-blue prose-blockquote:text-muted prose-blockquote:bg-cream prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-2xl">
                                <p className="text-lg text-charcoal/80 leading-relaxed first:font-semibold first:text-charcoal">
                                    There is something magical about discovering a place that feels like it belongs only to you. Tucked away from the tourist crowds, hidden beyond the guidebook pages, these are the spots that give a city its true character.
                                </p>

                                <p>In a world where every popular destination has been Instagrammed to saturation, the real thrill of travel lies in uncovering those quiet corners that retain their authenticity. Our city, for all its famous landmarks and bustling thoroughfares, harbors a wealth of secrets waiting to be discovered by those willing to wander off the beaten path.</p>

                                <h2>The Hidden Courtyard Café</h2>
                                <p>Tucked within a narrow alley that most passersby would never notice, lies a charming courtyard café that has been serving the neighborhood for over three decades. The entrance is unmarked, known only to locals and the occasional wandering traveler who happens to glance down the right passage at the right moment.</p>

                                <blockquote>
                                    "The best discoveries are made not with a map, but with an open mind and comfortable walking shoes."
                                </blockquote>

                                <p>Once inside, the city noise fades away, replaced by the gentle trickle of a stone fountain and the aroma of freshly roasted coffee. The owner, Maria, knows most of her customers by name and takes pride in her secret garden oasis. Her homemade pastries, particularly the almond croissants, have achieved legendary status among those in the know.</p>

                                <h2>The Rooftop with a View</h2>
                                <p>A few blocks away, above an unassuming bookstore, a hidden rooftop terrace offers one of the most breathtaking views of the city skyline. The entrance is through a fire escape behind the philosophy section — a fitting metaphor for the elevated perspective you will gain once you reach the top.</p>

                                <p>The rooftop is adorned with potted plants, string lights, and a few weathered wooden benches. It is a favorite spot for local artists and writers who come here to work, dream, and watch the sunset paint the city in shades of amber and rose.</p>

                                <h2>The Underground Art Gallery</h2>
                                <p>Beneath the city streets, in what was once a network of storage cellars, an underground art collective has transformed forgotten spaces into a vibrant gallery. The entrance is through a nondescript door painted charcoal gray — easy to miss unless you know exactly what to look for.</p>

                                <p>The gallery rotates its exhibitions monthly, featuring everything from avant-garde installations to traditional local crafts. The collective operates on a pay-what-you-feel model, believing that art should be accessible to everyone regardless of their budget. On any given evening, you might find poetry readings, live music performances, or experimental theater among the exposed brick walls.</p>

                                <h2>The Family-Run Trattoria</h2>
                                <p>In a residential neighborhood far from the tourist centers, a tiny trattoria has been serving authentic regional cuisine for four generations. There is no menu — the chef, Nonna Rosetta, cooks whatever is fresh at the market that morning. Her handmade pasta, simmered in sauces perfected over a lifetime, is nothing short of transformative.</p>

                                <p>The trattoria has only six tables, and reservations are nearly impossible to get. But if you arrive early and charm your way into Rosetta's good graces, you might just secure a seat. The reward is a meal that will redefine your understanding of Italian cuisine.</p>

                                <h2>Making Your Own Discoveries</h2>
                                <p>The beauty of hidden gems is that they are personal. What resonates with one traveler may not with another. The key is to approach each destination with curiosity, to talk to locals, to wander without purpose, and to say yes to unexpected invitations. Some of the best travel memories are found not in guidebooks, but in the serendipitous moments that happen when you least expect them.</p>

                                <p>So next time you find yourself in a new city, resist the urge to check off a list of tourist attractions. Instead, get lost. Ask a shopkeeper where they would take their visiting mother. Follow a intriguing alleyway. Your reward will be a travel experience that is uniquely, authentically yours.</p>
                            </div>

                            <div className="mt-10 pt-8 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                                <div className="flex flex-wrap gap-2">
                                    {PLACEHOLDER_POST.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-blue/5 text-muted border border-brand-blue/10">{tag}</span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted mr-1">Share:</span>
                                    <button onClick={() => handleShare('facebook')} className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors text-xs font-bold">F</button>
                                    <button onClick={() => handleShare('twitter')} className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors text-xs font-bold">X</button>
                                    <button onClick={() => handleShare('linkedin')} className="w-9 h-9 rounded-lg bg-blue-700 text-white flex items-center justify-center hover:bg-blue-800 transition-colors text-xs font-bold">in</button>
                                    <button onClick={() => handleShare('copy')} className="w-9 h-9 rounded-lg bg-gray-200 text-charcoal flex items-center justify-center hover:bg-gray-300 transition-colors relative">
                                        {copied ? (
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                        ) : (
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>
                                        )}
                                        {copied && <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-charcoal text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">Copied!</span>}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay="delay-200" className="mt-8 bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm flex flex-col sm:flex-row items-start gap-6">
                        <img src={PLACEHOLDER_POST.authorAvatar} alt={PLACEHOLDER_POST.author} className="w-20 h-20 rounded-2xl object-cover ring-2 ring-brand-blue/10 shrink-0" />
                        <div>
                            <h3 className="font-display text-lg font-bold text-charcoal">About {PLACEHOLDER_POST.author}</h3>
                            <p className="text-muted text-sm leading-relaxed mt-2">{PLACEHOLDER_POST.authorBio}</p>
                            <div className="flex items-center gap-2 mt-4">
                                <span className="text-xs font-medium text-brand-blue">Follow:</span>
                                {['Twitter', 'LinkedIn', 'Instagram'].map((s) => (
                                    <button key={s} className="text-xs text-muted hover:text-brand-blue transition-colors">{s}</button>
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay="delay-300" className="mt-8">
                        <h2 className="font-display text-2xl font-bold text-charcoal mb-6">Comments ({COMMENTS.length})</h2>
                        <div className="space-y-6 mb-10">
                            {COMMENTS.map((c) => (
                                <div key={c.id} className="bg-white rounded-2xl p-6 border border-gray-200/80">
                                    <div className="flex items-center gap-3 mb-3">
                                        <img src={c.avatar} alt={c.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <p className="text-sm font-semibold text-charcoal">{c.name}</p>
                                            <p className="text-xs text-muted">{c.date}</p>
                                        </div>
                                    </div>
                                    <p className="text-muted text-sm leading-relaxed">{c.text}</p>
                                    <button className="text-xs font-semibold text-brand-blue hover:underline mt-3">Reply</button>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80">
                            <h3 className="font-display text-lg font-bold text-charcoal mb-5">Leave a Comment</h3>
                            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal mb-1.5">Name <span className="text-terracotta">*</span></label>
                                        <input
                                            type="text"
                                            value={commentForm.name}
                                            onChange={(e) => setCommentForm((p) => ({ ...p, name: e.target.value }))}
                                            placeholder="Your name"
                                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-charcoal placeholder-muted/40 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all bg-gray-50"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal mb-1.5">Email <span className="text-terracotta">*</span></label>
                                        <input
                                            type="email"
                                            value={commentForm.email}
                                            onChange={(e) => setCommentForm((p) => ({ ...p, email: e.target.value }))}
                                            placeholder="your@email.com"
                                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-charcoal placeholder-muted/40 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all bg-gray-50"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Comment <span className="text-terracotta">*</span></label>
                                    <textarea
                                        rows="4"
                                        value={commentForm.comment}
                                        onChange={(e) => setCommentForm((p) => ({ ...p, comment: e.target.value }))}
                                        placeholder="Share your thoughts..."
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-charcoal placeholder-muted/40 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all bg-gray-50 resize-none"
                                    />
                                </div>
                                <Button type="submit" className="bg-brand-blue hover:bg-brand-blue/90 text-white px-6 py-3 rounded-xl text-sm font-semibold">
                                    Post Comment
                                </Button>
                            </form>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-12">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Continue Reading</span>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">Related <span className="text-brand-blue">Articles</span></h2>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {RELATED_POSTS.map((post, i) => (
                            <AnimatedSection key={post.id} animation="animate-fade-in-up" delay={`delay-${(i + 1) * 150}`}>
                                <Link href="#" className="group block bg-cream rounded-2xl overflow-hidden border border-gray-200/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
                                    <div className="relative h-48 overflow-hidden">
                                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute top-3 left-3">
                                            <span className="text-[10px] font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full px-2.5 py-0.5 border border-white/20">{post.category}</span>
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <p className="text-xs text-muted mb-2">{post.date}</p>
                                        <h3 className="font-display text-base font-bold text-charcoal group-hover:text-brand-blue transition-colors line-clamp-2">{post.title}</h3>
                                    </div>
                                </Link>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-brand-blue relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold-sage/8 blur-3xl" />
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Enjoyed This Article?</h2>
                        <p className="mt-3 text-white/70 max-w-xl mx-auto">Subscribe to our newsletter to receive more travel inspiration and insider tips delivered to your inbox.</p>
                        <div className="mt-8 inline-flex items-center gap-2">
                            <Link
                                href={route('public.blog')}
                                className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-lg shadow-gold-sage/20 hover:-translate-y-0.5"
                            >
                                More Articles
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </PublicLayout>
    );
}
