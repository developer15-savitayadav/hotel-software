import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    setInView(true);
                    obs.disconnect();
                }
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

const facilities = [
    {
        id: 1,
        title: 'Swimming Pool',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
            </svg>
        ),
        description: 'Take a dip in our temperature-controlled infinity pool overlooking the city skyline. Enjoy poolside service with refreshing beverages and light snacks delivered straight to your lounger.',
        features: ['Temperature-controlled infinity pool', 'Poolside food & beverage service', 'Sun loungers & cabanas', 'Towels & pool amenities', 'Evening illuminated swim', 'Lifeguard on duty'],
        hours: '6:00 AM - 10:00 PM',
        location: 'Level 3, West Wing',
        color: 'from-blue-400 to-cyan-300',
    },
    {
        id: 2,
        title: 'Spa & Wellness',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
        ),
        description: 'Rejuvenate mind, body and soul at our world-class spa. From traditional Ayurvedic treatments to modern therapeutic massages, our expert therapists curate a wellness experience tailored just for you.',
        features: ['Ayurvedic treatments', 'Swedish & deep tissue massages', 'Facial therapies & scrubs', 'Steam room & sauna', 'Jacuzzi & hydrotherapy', 'Organic skincare products'],
        hours: '8:00 AM - 9:00 PM',
        location: 'Level 2, East Wing',
        color: 'from-purple-400 to-pink-300',
    },
    {
        id: 3,
        title: 'Fitness Center',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
        ),
        description: 'Stay fit on your travels at our state-of-the-art fitness center. Equipped with premium cardio machines, free weights, and dedicated spaces for yoga and functional training.',
        features: ['Cardio machines & free weights', 'Personal training sessions', 'Daily yoga & pilates classes', 'Functional training zone', 'Juice bar & smoothies', 'Towel & locker service'],
        hours: '5:00 AM - 11:00 PM',
        location: 'Level 4, North Wing',
        color: 'from-green-400 to-emerald-300',
    },
    {
        id: 4,
        title: 'Fine Dining Restaurant',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
            </svg>
        ),
        description: 'Indulge in an award-winning culinary journey at our signature restaurant. Our master chefs blend international flavors with local ingredients to create unforgettable dining experiences.',
        features: ['Multi-cuisine menu', 'Award-winning chef', 'Private dining rooms', 'Wine cellar with 200+ labels', 'Seasonal tasting menus', 'Dietary accommodations'],
        hours: 'Breakfast: 7-10:30AM | Lunch: 12-3PM | Dinner: 6-11PM',
        location: 'Level 1, Lobby',
        color: 'from-orange-400 to-amber-300',
    },
    {
        id: 5,
        title: 'Conference Hall',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
            </svg>
        ),
        description: 'Host successful business events in our fully equipped conference hall. With advanced AV technology, flexible seating arrangements, and dedicated event coordinators, your meeting will be seamless.',
        features: ['AV equipment & projector', 'High-speed conferencing', 'Flexible seating layouts', 'Event coordination team', 'Catering services', 'Breakout rooms'],
        hours: '7:00 AM - 10:00 PM',
        location: 'Level 5, East Wing',
        color: 'from-slate-500 to-slate-400',
    },
    {
        id: 6,
        title: 'Valet Parking',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
        ),
        description: 'Arrive and leave your worries behind. Our professional valet team ensures your vehicle is parked securely and returned to you promptly whenever you need it.',
        features: ['24/7 valet service', 'Covered & secure parking', 'CCTV surveillance', 'Car wash service', 'EV charging stations', 'Complimentary parking for guests'],
        hours: '24 Hours',
        location: 'Basement Levels B1-B3',
        color: 'from-gray-500 to-gray-400',
    },
    {
        id: 7,
        title: 'High-Speed Wi-Fi',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
            </svg>
        ),
        description: 'Stay connected with enterprise-grade Wi-Fi throughout the property. Whether you are working from your room or streaming in the lobby, enjoy blazing-fast internet with complete coverage.',
        features: ['1 Gbps fiber connection', 'Full property coverage', 'Secure guest network', 'No device limits', 'VPN friendly', 'IT support available'],
        hours: '24 Hours',
        location: 'Throughout the hotel',
        color: 'from-blue-500 to-indigo-400',
    },
    {
        id: 8,
        title: 'Airport Pickup',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
        ),
        description: 'Begin your stay in ultimate comfort. Our luxury fleet of vehicles will greet you at the airport and whisk you away to the hotel in style. Professional chauffeurs ensure a smooth journey.',
        features: ['Luxury sedan & SUV fleet', 'Meet & greet at arrivals', 'Flight tracking', 'Child seats available', 'Complimentary refreshments', '24/7 booking service'],
        hours: '24 Hours (advance booking required)',
        location: 'Airport pickup zone',
        color: 'from-amber-500 to-yellow-400',
    },
    {
        id: 9,
        title: 'Laundry & Dry Cleaning',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
            </svg>
        ),
        description: 'Travel light and look your best with our professional laundry and dry cleaning services. Same-day turnaround ensures your clothes are fresh and pressed when you need them.',
        features: ['Same-day service', 'Dry cleaning & pressing', 'Stain treatment', 'Garment repairs', 'Eco-friendly products', 'Doorstep pickup & delivery'],
        hours: '7:00 AM - 9:00 PM',
        location: 'Level 1, Service Wing',
        color: 'from-sky-400 to-teal-300',
    },
    {
        id: 10,
        title: 'Room Service',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
            </svg>
        ),
        description: 'Enjoy restaurant-quality meals from the comfort of your room. Our 24/7 in-room dining menu offers an extensive selection of international dishes, snacks, and beverages delivered to your door.',
        features: ['24/7 availability', 'Full restaurant menu', 'Express breakfast service', 'Dietary options', 'Complimentary tea & coffee', 'Late-night menu'],
        hours: '24 Hours',
        location: 'Delivered to your room',
        color: 'from-rose-400 to-red-300',
    },
    {
        id: 11,
        title: 'Kids Area',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
        ),
        description: 'Our supervised kids area offers a safe and fun environment for children of all ages. With engaging activities, games, and educational programs, parents can relax knowing their little ones are well cared for.',
        features: ['Supervised by trained staff', 'Arts & crafts sessions', 'Indoor playground', 'Video games & movies', 'Storytelling & music', 'Childrens menu available'],
        hours: '9:00 AM - 8:00 PM',
        location: 'Level 2, South Wing',
        color: 'from-yellow-400 to-orange-300',
    },
    {
        id: 12,
        title: 'Rooftop Bar',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
            </svg>
        ),
        description: 'Sip handcrafted cocktails while taking in breathtaking panoramic views of the city skyline. Our rooftop bar offers an unparalleled atmosphere with live music, premium spirits, and expertly crafted drinks.',
        features: ['Panoramic city views', 'Craft cocktails & mocktails', 'Premium wine & spirits', 'Live music evenings', 'Canape menu', 'Sunset happy hour'],
        hours: '4:00 PM - 1:00 AM',
        location: 'Rooftop, Level 15',
        color: 'from-violet-400 to-purple-300',
    },
    {
        id: 13,
        title: 'Event Hall',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
        ),
        description: 'Celebrate life\'s most memorable moments in our elegant event hall. From weddings and anniversaries to corporate galas, our dedicated events team brings your vision to life with meticulous attention to detail.',
        features: ['Capacity up to 500 guests', 'Wedding planning team', 'In-house catering', 'Sound & lighting system', 'Dance floor & stage', 'Bridal suite'],
        hours: 'By appointment',
        location: 'Level 6, Grand Wing',
        color: 'from-pink-400 to-rose-300',
    },
];

const hoursData = [
    { facility: 'Swimming Pool', opening: '6:00 AM', closing: '10:00 PM' },
    { facility: 'Spa & Wellness', opening: '8:00 AM', closing: '9:00 PM' },
    { facility: 'Fitness Center', opening: '5:00 AM', closing: '11:00 PM' },
    { facility: 'Fine Dining Restaurant', opening: '7:00 AM', closing: '11:00 PM' },
    { facility: 'Conference Hall', opening: '7:00 AM', closing: '10:00 PM' },
    { facility: 'Valet Parking', opening: '24 Hours', closing: '24 Hours' },
    { facility: 'High-Speed Wi-Fi', opening: '24 Hours', closing: '24 Hours' },
    { facility: 'Airport Pickup', opening: '24 Hours', closing: '24 Hours' },
    { facility: 'Laundry & Dry Cleaning', opening: '7:00 AM', closing: '9:00 PM' },
    { facility: 'Room Service', opening: '24 Hours', closing: '24 Hours' },
    { facility: 'Kids Area', opening: '9:00 AM', closing: '8:00 PM' },
    { facility: 'Rooftop Bar', opening: '4:00 PM', closing: '1:00 AM' },
    { facility: 'Event Hall', opening: 'By appointment', closing: 'By appointment' },
];

const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop', alt: 'Swimming Pool', label: 'Infinity Pool' },
    { src: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6f?w=600&h=400&fit=crop', alt: 'Spa', label: 'Luxury Spa' },
    { src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&h=400&fit=crop', alt: 'Fitness Center', label: 'Fitness Center' },
    { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop', alt: 'Restaurant', label: 'Fine Dining' },
    { src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop', alt: 'Event Hall', label: 'Grand Event Hall' },
    { src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&h=400&fit=crop', alt: 'Bar', label: 'Rooftop Bar' },
    { src: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=600&h=400&fit=crop', alt: 'Conference', label: 'Conference Hall' },
    { src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop', alt: 'Kids Area', label: 'Kids Zone' },
];

const mapMarkers = [
    { label: 'Pool', top: '15%', left: '20%', color: 'bg-blue-400' },
    { label: 'Spa', top: '25%', left: '55%', color: 'bg-purple-400' },
    { label: 'Fitness', top: '10%', left: '70%', color: 'bg-emerald-400' },
    { label: 'Restaurant', top: '50%', left: '15%', color: 'bg-amber-400' },
    { label: 'Conference', top: '30%', left: '80%', color: 'bg-slate-400' },
    { label: 'Parking', top: '70%', left: '10%', color: 'bg-gray-400' },
    { label: 'Kids Area', top: '55%', left: '65%', color: 'bg-yellow-400' },
    { label: 'Rooftop Bar', top: '5%', left: '40%', color: 'bg-violet-400' },
    { label: 'Event Hall', top: '65%', left: '45%', color: 'bg-pink-400' },
    { label: 'Laundry', top: '75%', left: '75%', color: 'bg-teal-400' },
];

export default function Facilities() {
    return (
        <PublicLayout title="Facilities">
            <Head title="Facilities" />

            {/* Hero Section */}
            <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-[#163A5C] to-accent-blue" />
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-gold-sage/30 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-blue/30 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-terracotta/20 rounded-full blur-3xl" />
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <AnimatedSection animation="animate-fade-in-up">
                        <span className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-semibold tracking-wide mb-6 border border-white/10">
                            Premium Hotel Amenities
                        </span>
                    </AnimatedSection>
                    <AnimatedSection animation="animate-text-slide-up" delay="delay-200">
                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6">
                            World-Class
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-sage via-yellow-300 to-gold-sage">Facilities</span>
                        </h1>
                    </AnimatedSection>
                    <AnimatedSection animation="animate-fade-in-up" delay="delay-400">
                        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                            Every detail meticulously crafted to make your stay extraordinary. Discover a world of luxury, comfort, and impeccable service.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection animation="animate-fade-in-up" delay="delay-600">
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="#facilities" className="inline-flex items-center gap-2 bg-white text-brand-blue px-8 py-3.5 rounded-xl font-semibold hover:bg-white/90 transition-all duration-300 shadow-xl shadow-black/20 hover:-translate-y-0.5">
                                Explore Facilities
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
                            </Link>
                            <Link href="#hours" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5">
                                View Hours
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-cream to-transparent" />
            </section>

            {/* Facility Grid Section */}
            <section id="facilities" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <AnimatedSection className="text-center mb-16">
                    <span className="text-brand-blue font-semibold text-sm tracking-widest uppercase">Hotel Amenities</span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mt-3 mb-4">Everything You Need</h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">From relaxation to productivity, every facility is designed to enhance your stay.</p>
                </AnimatedSection>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {facilities.map((facility, index) => (
                        <AnimatedSection key={facility.id} animation="animate-fade-in-up" delay={`delay-${Math.min((index % 6) * 100 + 100, 1200)}`}>
                            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-md shadow-charcoal/5 hover:shadow-xl hover:shadow-charcoal/10 transition-all duration-500 hover:-translate-y-1.5">
                                <div className={`h-2 bg-gradient-to-r ${facility.color}`} />
                                <div className="p-6 lg:p-8">
                                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${facility.color} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-500`}>
                                        {facility.icon}
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-charcoal mb-3">{facility.title}</h3>
                                    <p className="text-muted text-sm leading-relaxed mb-5">{facility.description}</p>
                                    <div className="space-y-2 mb-5">
                                        {facility.features.map((feat, i) => (
                                            <div key={i} className="flex items-start gap-2.5 text-sm text-charcoal/70">
                                                <svg className="w-4 h-4 text-brand-blue mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                </svg>
                                                <span>{feat}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-xs text-muted">
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span>{facility.hours}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-muted">
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                            </svg>
                                            <span>{facility.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </section>

            {/* Interactive Map Section */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-blue-light/30">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-16">
                        <span className="text-brand-blue font-semibold text-sm tracking-widest uppercase">Hotel Map</span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mt-3 mb-4">Find Your Way Around</h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">Explore our property layout and discover the location of every facility.</p>
                    </AnimatedSection>
                    <AnimatedSection animation="animate-scale-in">
                        <div className="relative bg-white rounded-3xl shadow-lg shadow-charcoal/5 overflow-hidden border border-brand-blue/10">
                            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 via-cream to-accent-blue/5">
                                    <div className="absolute inset-0 opacity-10">
                                        <div style={{ backgroundImage: 'radial-gradient(circle, #1F4E79 1px, transparent 1px)', backgroundSize: '40px 40px' }} className="absolute inset-0" />
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <svg className="w-16 h-16 text-brand-blue/20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                                            </svg>
                                            <p className="text-muted/50 text-sm font-medium">Interactive Property Map</p>
                                        </div>
                                    </div>
                                    {mapMarkers.map((marker, i) => (
                                        <div
                                            key={i}
                                            className="absolute group cursor-pointer"
                                            style={{ top: marker.top, left: marker.left }}
                                        >
                                            <div className={`relative w-4 h-4 ${marker.color} rounded-full shadow-lg animate-pulse group-hover:animate-none group-hover:scale-150 transition-transform duration-300`}>
                                                <div className={`absolute -inset-2 ${marker.color} rounded-full opacity-30 group-hover:opacity-50 transition-opacity`} />
                                            </div>
                                            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0 pointer-events-none">
                                                <span className="bg-charcoal text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">{marker.label}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="px-6 py-4 bg-white border-t border-brand-blue/5 flex flex-wrap gap-3">
                                {mapMarkers.map((marker, i) => (
                                    <div key={i} className="flex items-center gap-2 text-xs text-muted">
                                        <span className={`w-2.5 h-2.5 rounded-full ${marker.color}`} />
                                        <span>{marker.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* Operating Hours Table Section */}
            <section id="hours" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <AnimatedSection className="text-center mb-16">
                    <span className="text-brand-blue font-semibold text-sm tracking-widest uppercase">Schedule</span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mt-3 mb-4">Operating Hours</h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">Plan your day with our facility timings. Most facilities are available seven days a week.</p>
                </AnimatedSection>
                <AnimatedSection animation="animate-fade-in-up">
                    <div className="bg-white rounded-3xl shadow-lg shadow-charcoal/5 overflow-hidden border border-brand-blue/10">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-gradient-to-r from-brand-blue to-accent-blue">
                                        <th className="px-6 py-5 text-white font-semibold text-sm tracking-wider uppercase">Facility</th>
                                        <th className="px-6 py-5 text-white font-semibold text-sm tracking-wider uppercase">Opening Time</th>
                                        <th className="px-6 py-5 text-white font-semibold text-sm tracking-wider uppercase">Closing Time</th>
                                        <th className="px-6 py-5 text-white font-semibold text-sm tracking-wider uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {hoursData.map((row, i) => {
                                        const isOpen247 = row.opening === '24 Hours';
                                        const isByAppointment = row.opening === 'By appointment';
                                        return (
                                            <tr key={i} className={`border-b border-gray-50 transition-colors hover:bg-brand-blue/5 ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                                                <td className="px-6 py-4">
                                                    <span className="font-semibold text-charcoal text-sm">{row.facility}</span>
                                                </td>
                                                <td className="px-6 py-4 text-muted text-sm">{row.opening}</td>
                                                <td className="px-6 py-4 text-muted text-sm">{row.closing}</td>
                                                <td className="px-6 py-4">
                                                    {isByAppointment ? (
                                                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                                                            Appointment
                                                        </span>
                                                    ) : isOpen247 ? (
                                                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success bg-green-50 px-3 py-1 rounded-full">
                                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                            Open 24/7
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-blue bg-brand-blue-light px-3 py-1 rounded-full">
                                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                            Open Now
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </AnimatedSection>
            </section>

            {/* Gallery Section */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-blue-light/30">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-16">
                        <span className="text-brand-blue font-semibold text-sm tracking-widest uppercase">Gallery</span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mt-3 mb-4">A Visual Tour</h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">Browse through our facilities and get a glimpse of the luxury that awaits you.</p>
                    </AnimatedSection>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {galleryImages.map((img, i) => (
                            <AnimatedSection key={i} animation="animate-scale-in" delay={`delay-${Math.min(i * 100, 800)}`} className={`${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                                <div className="group relative rounded-2xl overflow-hidden shadow-md shadow-charcoal/5 cursor-pointer">
                                    <div className={`relative overflow-hidden ${i === 0 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-square'}`}>
                                        <img
                                            src={img.src}
                                            alt={img.alt}
                                            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                            <span className="text-white font-semibold text-sm">{img.label}</span>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <AnimatedSection animation="animate-scale-in">
                        <div className="relative bg-gradient-to-br from-brand-blue via-[#163A5C] to-accent-blue rounded-3xl overflow-hidden shadow-2xl shadow-brand-blue/25">
                            <div className="absolute inset-0 opacity-20">
                                <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold-sage/30 rounded-full blur-3xl" />
                                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-terracotta/20 rounded-full blur-3xl" />
                            </div>
                            <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
                                <AnimatedSection animation="animate-fade-in-up">
                                    <span className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-semibold tracking-wide mb-6 border border-white/10">
                                        Experience Luxury
                                    </span>
                                </AnimatedSection>
                                <AnimatedSection animation="animate-text-slide-up" delay="delay-200">
                                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                                        Ready for an
                                        <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-sage via-yellow-300 to-gold-sage">Unforgettable Stay?</span>
                                    </h2>
                                </AnimatedSection>
                                <AnimatedSection animation="animate-fade-in-up" delay="delay-400">
                                    <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
                                        Book your stay today and enjoy full access to all our world-class facilities. Experience hospitality redefined.
                                    </p>
                                </AnimatedSection>
                                <AnimatedSection animation="animate-fade-in-up" delay="delay-600">
                                    <div className="flex flex-wrap justify-center gap-4">
                                        <Link
                                            href={route('public.rooms')}
                                            className="inline-flex items-center gap-2 bg-white text-brand-blue px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/90 transition-all duration-300 shadow-xl shadow-black/20 hover:-translate-y-0.5 hover:shadow-2xl"
                                        >
                                            Book Your Room
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                                        </Link>
                                        <Link
                                            href={route('public.contact')}
                                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5"
                                        >
                                            Contact Us
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                                        </Link>
                                    </div>
                                </AnimatedSection>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

        </PublicLayout>
    );
}
