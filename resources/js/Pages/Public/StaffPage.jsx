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

const FILTERS = ['All', 'Management', 'Reception', 'Housekeeping', 'Chef', 'Concierge', 'Support'];

const SAMPLE_STAFF = [
    { id: 1, name: 'Eleanor Vance', role: 'General Manager', department: 'Management', experience: '18 years', languages: ['English', 'French', 'Italian'], bio: 'At the helm of our hotel with over a decade and a half of luxury hospitality leadership, Eleanor ensures every guest receives nothing short of perfection.', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face', featured: true, social: { linkedin: '#', twitter: '#' } },
    { id: 2, name: 'Marcus Sterling', role: 'Operations Director', department: 'Management', experience: '15 years', languages: ['English', 'Spanish', 'German'], bio: 'Marcus orchestrates the seamless daily operations of our property, bringing precision and warmth to every department he oversees.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face', featured: true, social: { linkedin: '#', twitter: '#' } },
    { id: 3, name: 'Sofia Reyes', role: 'Head of Guest Relations', department: 'Management', experience: '12 years', languages: ['English', 'Spanish', 'Portuguese', 'Japanese'], bio: 'Sofia cultivates lasting relationships with our clientele, curating personalized experiences that transform a stay into a cherished memory.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face', featured: true, social: { linkedin: '#', twitter: '#' } },
    { id: 4, name: 'James Whitfield', role: 'Front Desk Manager', department: 'Reception', experience: '9 years', languages: ['English', 'Mandarin'], bio: 'James leads our front desk team with a calm, professional demeanor, ensuring check-in is as memorable as the stay itself.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#' } },
    { id: 5, name: 'Amara Okafor', role: 'Senior Receptionist', department: 'Reception', experience: '6 years', languages: ['English', 'French', 'Yoruba'], bio: 'Amara\'s radiant smile and meticulous attention to detail put every guest at ease the moment they step through our doors.', avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#', twitter: '#' } },
    { id: 6, name: 'Liam Connolly', role: 'Executive Housekeeper', department: 'Housekeeping', experience: '14 years', languages: ['English', 'Irish'], bio: 'Liam maintains the impeccable standards of cleanliness and comfort that define our brand, leading a dedicated team with pride.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#' } },
    { id: 7, name: 'Priya Sharma', role: 'Head Housekeeper', department: 'Housekeeping', experience: '8 years', languages: ['English', 'Hindi', 'Punjabi'], bio: 'Priya\'s eagle eye and passion for perfection ensure every suite and corridor sparkles with the elegance our guests expect.', avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#', twitter: '#' } },
    { id: 8, name: 'Pierre Dubois', role: 'Executive Chef', department: 'Chef', experience: '20 years', languages: ['French', 'English', 'Italian'], bio: 'Award-winning Chef Pierre crafts culinary masterpieces that celebrate local ingredients and global techniques, earning our restaurant international acclaim.', avatar: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#', instagram: '#' } },
    { id: 9, name: 'Yuki Tanaka', role: 'Sous Chef', department: 'Chef', experience: '11 years', languages: ['Japanese', 'English', 'Cantonese'], bio: 'Yuki brings an artistic sensibility to every plate, blending Japanese precision with international flavors in our signature dishes.', avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&h=400&fit=crop&crop=face', featured: false, social: { instagram: '#' } },
    { id: 10, name: 'Carlos Mendez', role: 'Head Concierge', department: 'Concierge', experience: '16 years', languages: ['Spanish', 'English', 'French', 'Arabic'], bio: 'Carlos possesses an encyclopedic knowledge of the city and an unwavering commitment to fulfilling every guest request, no matter how extraordinary.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#', twitter: '#' } },
    { id: 11, name: 'Naomi Chen', role: 'Concierge Specialist', department: 'Concierge', experience: '5 years', languages: ['Mandarin', 'English', 'Korean'], bio: 'Naomi anticipates needs before they are spoken, arranging exclusive experiences that turn a simple visit into an extraordinary journey.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#' } },
    { id: 12, name: 'David Okonkwo', role: 'IT Support Manager', department: 'Support', experience: '13 years', languages: ['English', 'Swahili'], bio: 'David keeps our technology infrastructure running flawlessly, ensuring every digital touchpoint enhances rather than interrupts the guest experience.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#', twitter: '#' } },
    { id: 13, name: 'Rachel Kim', role: 'Human Resources Manager', department: 'Support', experience: '10 years', languages: ['English', 'Korean'], bio: 'Rachel nurtures our team culture, recruiting and developing the talented individuals who bring our luxury hospitality vision to life every day.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#' } },
    { id: 14, name: 'Ahmed Al-Rashid', role: 'Guest Experience Coordinator', department: 'Reception', experience: '7 years', languages: ['Arabic', 'English', 'Turkish'], bio: 'Ahmed\'s multicultural perspective and genuine warmth make international guests feel especially welcomed and understood.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face', featured: false, social: { linkedin: '#', twitter: '#' } },
];

export default function StaffPage({ staffMembers = SAMPLE_STAFF }) {
    const [activeFilter, setActiveFilter] = useState('All');

    const filtered = activeFilter === 'All'
        ? staffMembers
        : staffMembers.filter((s) => s.department === activeFilter);

    const management = staffMembers.filter((s) => s.featured);
    const others = filtered.filter((s) => !s.featured);

    return (
        <PublicLayout title="Meet Our Team">
            <Head title="Meet Our Team" />

            <section className="relative min-h-[70vh] bg-charcoal overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-40 animate-hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/30" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">Our People</span>
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
                            Meet Our{' '}
                            <span className="text-gold-sage">Team</span>
                        </h1>
                        <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                            Behind every extraordinary stay is an extraordinary team. Get to know the passionate individuals
                            who dedicate themselves to crafting unforgettable experiences.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-20 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Leadership</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">Executive Team</h2>
                        <p className="mt-4 text-muted max-w-xl mx-auto text-lg">
                            Our management team brings decades of combined expertise in world-class hospitality.
                        </p>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-3 gap-8 mb-20">
                        {management.map((member, i) => (
                            <AnimatedSection key={member.id} delay={`delay-${(i + 1) * 200}`}>
                                <div className="group relative bg-white rounded-3xl overflow-hidden border border-gray-200/80 hover:border-brand-blue/20 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500 hover:-translate-y-2">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue via-gold-sage to-terracotta" />
                                    <div className="p-6 sm:p-8">
                                        <div className="relative mx-auto w-32 h-32 sm:w-40 sm:h-40 mb-6">
                                            <div className="absolute -inset-2 bg-gradient-to-br from-brand-blue/10 to-gold-sage/10 rounded-full blur-xl" />
                                            <img
                                                src={member.avatar}
                                                alt={member.name}
                                                className="relative w-full h-full rounded-full object-cover border-4 border-white shadow-xl"
                                            />
                                            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-success rounded-full border-2 border-white flex items-center justify-center">
                                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <div className="flex items-center justify-center gap-2 mb-1">
                                                <h3 className="font-display text-xl font-bold text-charcoal">{member.name}</h3>
                                            </div>
                                            <p className="text-brand-blue font-semibold text-sm mb-2">{member.role}</p>
                                            <div className="flex items-center justify-center gap-2 mb-3">
                                                <Badge variant="info" className="text-xs">{member.experience}</Badge>
                                            </div>
                                            <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                                                {member.languages.map((lang) => (
                                                    <span key={lang} className="text-xs px-2.5 py-0.5 rounded-full bg-brand-blue/5 text-muted border border-brand-blue/10">
                                                        {lang}
                                                    </span>
                                                ))}
                                            </div>
                                            <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-3">{member.bio}</p>
                                            <div className="flex items-center justify-center gap-2">
                                                {member.social.linkedin && (
                                                    <a href={member.social.linkedin} className="w-9 h-9 rounded-xl bg-brand-blue/5 text-brand-blue flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all text-xs font-bold">
                                                        in
                                                    </a>
                                                )}
                                                {member.social.twitter && (
                                                    <a href={member.social.twitter} className="w-9 h-9 rounded-xl bg-brand-blue/5 text-brand-blue flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all text-xs font-bold">
                                                        X
                                                    </a>
                                                )}
                                                {member.social.instagram && (
                                                    <a href={member.social.instagram} className="w-9 h-9 rounded-xl bg-brand-blue/5 text-brand-blue flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all text-xs font-bold">
                                                        IG
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-12">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">Our People</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">All Team Members</h2>
                        <p className="mt-4 text-muted max-w-xl mx-auto text-lg">
                            Talented professionals dedicated to making your experience unforgettable.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection className="flex flex-wrap justify-center gap-2 mb-12">
                        {FILTERS.map((f) => (
                            <button
                                key={f}
                                onClick={() => setActiveFilter(f)}
                                className={cn(
                                    'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                                    activeFilter === f
                                        ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
                                        : 'bg-white text-muted border border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue hover:bg-brand-blue/5',
                                )}
                            >
                                {f}
                            </button>
                        ))}
                    </AnimatedSection>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {others.map((member, i) => (
                            <AnimatedSection key={member.id} delay={`delay-${(i % 8) * 100 + 100}`}>
                                <div className="group relative bg-cream rounded-2xl overflow-hidden border border-gray-200/80 hover:border-brand-blue/20 hover:shadow-xl hover:shadow-brand-blue/5 transition-all duration-500 hover:-translate-y-1 h-full">
                                    <div className="p-5">
                                        <div className="relative mx-auto w-24 h-24 mb-4">
                                            <div className="absolute -inset-1.5 bg-gradient-to-br from-brand-blue/8 to-gold-sage/8 rounded-full blur-md" />
                                            <img
                                                src={member.avatar}
                                                alt={member.name}
                                                className="relative w-full h-full rounded-full object-cover border-3 border-white shadow-md"
                                            />
                                        </div>
                                        <div className="text-center">
                                            <h3 className="font-display text-base font-bold text-charcoal">{member.name}</h3>
                                            <p className="text-brand-blue text-xs font-semibold mb-2">{member.role}</p>
                                            <Badge variant="info" className="text-xs mb-2">{member.experience}</Badge>
                                            <div className="flex flex-wrap justify-center gap-1 mb-3">
                                                {member.languages.slice(0, 3).map((lang) => (
                                                    <span key={lang} className="text-[10px] px-2 py-0.5 rounded-full bg-brand-blue/5 text-muted border border-brand-blue/10">
                                                        {lang}
                                                    </span>
                                                ))}
                                                {member.languages.length > 3 && (
                                                    <span className="text-[10px] text-muted">+{member.languages.length - 3}</span>
                                                )}
                                            </div>
                                            <p className="text-muted text-xs leading-relaxed mb-4 line-clamp-2">{member.bio}</p>
                                            <div className="flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                {member.social.linkedin && (
                                                    <a href={member.social.linkedin} className="w-7 h-7 rounded-lg bg-brand-blue/5 text-brand-blue flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all text-[10px] font-bold">
                                                        in
                                                    </a>
                                                )}
                                                {member.social.twitter && (
                                                    <a href={member.social.twitter} className="w-7 h-7 rounded-lg bg-brand-blue/5 text-brand-blue flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all text-[10px] font-bold">
                                                        X
                                                    </a>
                                                )}
                                                {member.social.instagram && (
                                                    <a href={member.social.instagram} className="w-7 h-7 rounded-lg bg-brand-blue/5 text-brand-blue flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all text-[10px] font-bold">
                                                        IG
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>

                    {others.length === 0 && (
                        <div className="text-center py-16">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-blue/5 flex items-center justify-center">
                                <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
                            </div>
                            <p className="text-muted text-sm">No team members found in this category.</p>
                            <button onClick={() => setActiveFilter('All')} className="mt-3 text-sm text-brand-blue font-semibold hover:underline">View all team members</button>
                        </div>
                    )}
                </div>
            </section>

            <section className="py-20 bg-brand-blue relative overflow-hidden">
                <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-gold-sage/8 blur-3xl" />
                <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">Join Us</span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">Become Part of Our Story</h2>
                        <p className="mt-4 text-brand-blue-light/80 max-w-2xl mx-auto text-lg">
                            We are always looking for passionate, talented individuals who share our commitment to extraordinary hospitality.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="#"
                                className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-base font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-lg shadow-gold-sage/20 hover:-translate-y-0.5"
                            >
                                View Open Positions
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                            </Link>
                            <Link
                                href={route('public.contact')}
                                className="inline-flex items-center gap-2.5 border border-white/30 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-white/10 transition-all duration-300"
                            >
                                Contact Our Team
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            <section className="py-16 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="grid md:grid-cols-4 gap-6">
                        {[
                            { number: '250+', label: 'Team Members' },
                            { number: '18yrs', label: 'Avg. Experience' },
                            { number: '24', label: 'Languages Spoken' },
                            { number: '98%', label: 'Guest Satisfaction' },
                        ].map((stat, i) => (
                            <div key={i} className="text-center bg-white rounded-2xl p-6 border border-gray-200/80 hover:shadow-lg hover:border-brand-blue/10 transition-all duration-300">
                                <p className="font-display text-3xl font-bold text-brand-blue">{stat.number}</p>
                                <p className="text-muted text-sm mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </AnimatedSection>
                </div>
            </section>
        </PublicLayout>
    );
}
