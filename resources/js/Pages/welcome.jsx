import { Head, Link, usePage } from "@inertiajs/react";
import { useState, useEffect, useRef, useCallback } from "react";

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

function AnimatedSection({
    children,
    className = "",
    animation = "animate-fade-in-up",
    delay = "",
}) {
    const [ref, inView] = useInView();
    return (
        <div
            ref={ref}
            className={`${inView ? `${animation} ${delay}` : "opacity-0"} ${className}`}
        >
            {children}
        </div>
    );
}

function useTilt(intensity = 12) {
    const ref = useRef(null);
    const [style, setStyle] = useState({});

    const handleMouseMove = useCallback(
        (e) => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            setStyle({
                transform: `perspective(800px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) scale3d(1.02,1.02,1.02)`,
                transition: "transform 0.15s ease-out",
            });
        },
        [intensity],
    );

    const handleMouseLeave = useCallback(() => {
        setStyle({
            transform:
                "perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)",
            transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        });
    }, []);

    return { ref, style, handleMouseMove, handleMouseLeave };
}

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Rooms", href: "#rooms" },
    { label: "Facilities", href: "#facilities" },
    { label: "Offers", href: "#offers" },
    { label: "Staff", href: "#staff" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
];

const heroSlides = [
    {
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop",
        tagline: "Welcome to HotelMS",
        title: "Manage Every Detail of Your Hotel",
        subtitle:
            "From the front desk to the kitchen, housekeeping to accounting — run your entire hospitality operation from one elegant, powerful platform.",
    },
    {
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&h=1080&fit=crop",
        tagline: "Luxury Redefined",
        title: "Elevate Guest Experiences",
        subtitle:
            "Smart check-in, personalized service, and seamless operations that turn first-time guests into loyal advocates.",
    },
    {
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&h=1080&fit=crop",
        tagline: "Revenue Intelligence",
        title: "Maximize Every Room Night",
        subtitle:
            "Dynamic pricing, real-time analytics, and revenue dashboards that help you make smarter decisions, faster.",
    },
    {
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&h=1080&fit=crop",
        tagline: "Team Collaboration",
        title: "Your Team, Perfectly Aligned",
        subtitle:
            "Housekeeping, front desk, kitchen, management — everyone on the same page with real-time task tracking.",
    },
];

const services = [
    {
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                />
            </svg>
        ),
        title: "Front Desk & Reservations",
        desc: "Streamlined check-in/check-out, real-time room availability, and a powerful booking engine that handles direct and OTA reservations seamlessly.",
    },
    {
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                />
            </svg>
        ),
        title: "Housekeeping & Maintenance",
        desc: "Smart task scheduling, priority-based room cleaning workflows, and maintenance tracking to keep your property in pristine condition.",
    },
    {
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
        title: "Restaurant & Kitchen",
        desc: "Complete food & beverage management with digital menus, order tracking, kitchen display systems, and POS integration.",
    },
    {
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                />
            </svg>
        ),
        title: "Financial Reports & Analytics",
        desc: "Real-time revenue dashboards, P&L statements, expense tracking, and occupancy analytics to drive smarter business decisions.",
    },
    {
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                />
            </svg>
        ),
        title: "Staff & HR Management",
        desc: "Attendance tracking, leave management, role-based access control, and performance monitoring for your entire team.",
    },
    {
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.171-.432 1.307-1.034l2.46-11.82a1.125 1.125 0 00-1.102-1.366H6.375l-.69-3.015M17.25 14.25V6.375a2.625 2.625 0 00-5.25 0v7.875"
                />
            </svg>
        ),
        title: "Inventory & Supply Chain",
        desc: "Automated stock tracking, low-stock alerts, supplier management, and purchase order workflows to prevent shortages.",
    },
];

const steps = [
    {
        num: "01",
        title: "Set Up Your Property",
        desc: "Create your hotel profile, configure rooms, set room types, and define rate plans in minutes.",
    },
    {
        num: "02",
        title: "Invite Your Team",
        desc: "Add staff members, assign roles and permissions, and configure department access levels.",
    },
    {
        num: "03",
        title: "Start Operations",
        desc: "Begin accepting reservations, managing housekeeping, tracking revenue — all from day one.",
    },
];

const testimonials = [
    {
        name: "Priya Sharma",
        role: "GM, The Grand Heritage",
        text: "HotelMS transformed how we manage our 120-room property. Check-in times dropped by 60% and our guest satisfaction scores have never been higher.",
        rating: 5,
    },
    {
        name: "Rajesh Patel",
        role: "Director, Sahyadri Resorts",
        text: "The financial reporting alone saved us 15 hours per month. Real-time occupancy data and revenue insights have changed how we make decisions.",
        rating: 5,
    },
    {
        name: "Ananya Krishnan",
        role: "Owner, Bloom Boutique Hotels",
        text: "Managing three properties from one dashboard is a game changer. The housekeeping module keeps our team aligned and accountable.",
        rating: 5,
    },
];

const reasons = [
    {
        title: "Built for Hospitality",
        desc: "Not a generic tool adapted for hotels — purpose-built from the ground up for hotel operations.",
        icon: "🏨",
    },
    {
        title: "Lightning Fast",
        desc: "Optimized for speed with real-time data sync. No lag, no waiting — just smooth operations.",
        icon: "⚡",
    },
    {
        title: "Multi-Property Ready",
        desc: "Manage one hotel or fifty from a single dashboard. Scale effortlessly as your portfolio grows.",
        icon: "🌐",
    },
    {
        title: "Cultural Sensitivity",
        desc: "Features like Bhumi Poojan scheduling, festival rate planning, and local payment integrations.",
        icon: "🙏",
    },
    {
        title: "24/7 Support",
        desc: "Dedicated onboarding team and round-the-clock support because your hotel never sleeps.",
        icon: "💬",
    },
    {
        title: "Data Security",
        desc: "Enterprise-grade encryption, role-based access, and full audit trails for complete peace of mind.",
        icon: "🔒",
    },
];

const blogPosts = [
    {
        title: "10 Ways to Reduce Hotel Operational Costs in 2026",
        excerpt:
            "From energy management to staff scheduling, discover practical strategies that top-performing hotels use to cut expenses.",
        date: "Jul 15, 2026",
        category: "Operations",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    },
    {
        title: "The Future of Hotel Technology: What to Expect",
        excerpt:
            "AI-powered concierge, IoT room controls, and blockchain payments — here is what the next five years hold.",
        date: "Jul 8, 2026",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop",
    },
    {
        title: "Guest Experience Trends Shaping Indian Hotels",
        excerpt:
            "Personalization, sustainability, and cultural immersion are driving the next wave of guest expectations.",
        date: "Jun 28, 2026",
        category: "Trends",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop",
    },
];

const projects = [
    {
        name: "The Grand Heritage",
        location: "Jaipur, Rajasthan",
        rooms: 120,
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop",
    },
    {
        name: "Sahyadri Mountain Resort",
        location: "Lonavala, Maharashtra",
        rooms: 85,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop",
    },
    {
        name: "Bloom Boutique",
        location: "Goa",
        rooms: 48,
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
    },
    {
        name: "Coastal Haven",
        location: "Kochi, Kerala",
        rooms: 64,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop",
    },
];

const roomTypes = [
    {
        name: "Deluxe Room",
        price: "$120",
        size: "320 sq ft",
        guests: "2 Guests",
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop",
        features: ["King Bed", "City View", "Free Wi-Fi", "Mini Bar"],
    },
    {
        name: "Premium Suite",
        price: "$220",
        size: "520 sq ft",
        guests: "2 Guests",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop",
        features: ["King Bed", "Ocean View", "Living Area", "Butler Service"],
    },
    {
        name: "Royal Suite",
        price: "$380",
        size: "850 sq ft",
        guests: "3 Guests",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
        features: [
            "Master Bedroom",
            "Panoramic View",
            "Jacuzzi",
            "Private Dining",
        ],
    },
    {
        name: "Family Room",
        price: "$180",
        size: "450 sq ft",
        guests: "4 Guests",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop",
        features: ["2 Queen Beds", "Garden View", "Kids Corner", "Extra Beds"],
    },
];

const facilities = [
    {
        icon: "🏊",
        title: "Swimming Pool",
        desc: "Temperature-controlled infinity pool with poolside service and sunset views.",
    },
    {
        icon: "💆",
        title: "Spa & Wellness",
        desc: "Full-service spa offering Ayurvedic treatments, massages, and holistic therapies.",
    },
    {
        icon: "🏋️",
        title: "Fitness Center",
        desc: "State-of-the-art gym equipment with personal trainers and yoga sessions.",
    },
    {
        icon: "🍽️",
        title: "Fine Dining",
        desc: "Award-winning multi-cuisine restaurant with private dining and room service.",
    },
    {
        icon: "🎪",
        title: "Banquet Halls",
        desc: "Elegant event spaces for weddings, conferences, and social celebrations.",
    },
    {
        icon: "🅿️",
        title: "Valet Parking",
        desc: "Complimentary valet parking with 24/7 security and covered garage.",
    },
    {
        icon: "📶",
        title: "High-Speed Wi-Fi",
        desc: "Enterprise-grade internet throughout the property for business and leisure.",
    },
    {
        icon: "🍸",
        title: "Rooftop Bar",
        desc: "Craft cocktails and curated spirits with panoramic city skyline views.",
    },
];

const offers = [
    {
        title: "Early Bird Special",
        discount: "25% OFF",
        desc: "Book 30 days in advance and save on your stay. Includes complimentary breakfast for two.",
        code: "EARLY25",
        valid: "Valid until Dec 31, 2026",
        gradient: "from-brand-blue via-accent-blue to-brand-blue",
    },
    {
        title: "Weekend Getaway",
        discount: "20% OFF",
        desc: "Escape the weekday rush. Friday to Sunday packages with spa credits and late checkout.",
        code: "WEEKEND20",
        valid: "Valid every Fri-Sun",
        gradient: "from-terracotta via-gold-sage to-terracotta",
    },
    {
        title: "Honeymoon Package",
        discount: "FREE UPGRADE",
        desc: "Complimentary suite upgrade, candlelight dinner, couples spa, and rose petal turndown.",
        code: "HONEYMOON",
        valid: "Valid year-round",
        gradient: "from-gold-sage via-terracotta to-gold-sage",
    },
];

const staff = [
    {
        name: "Vikram Desai",
        role: "General Manager",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face",
        exp: "18 Years Experience",
    },
    {
        name: "Meera Nair",
        role: "Head of Hospitality",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face",
        exp: "14 Years Experience",
    },
    {
        name: "Arjun Kapoor",
        role: "Executive Chef",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
        exp: "12 Years Experience",
    },
    {
        name: "Priya Menon",
        role: "Spa Director",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&crop=face",
        exp: "10 Years Experience",
    },
];

export default function Welcome() {
    const { auth } = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [slideDirection, setSlideDirection] = useState("next");
    const slideTimer = useRef(null);
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [facilityHover, setFacilityHover] = useState(null);
    const [serviceHover, setServiceHover] = useState(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const resetSlideTimer = useCallback(() => {
        clearInterval(slideTimer.current);
        slideTimer.current = setInterval(() => {
            setSlideDirection("next");
            setCurrentSlide((p) => (p + 1) % heroSlides.length);
        }, 6000);
    }, []);

    useEffect(() => {
        resetSlideTimer();
        return () => clearInterval(slideTimer.current);
    }, [resetSlideTimer]);

    const goToSlide = (i) => {
        setSlideDirection(i > currentSlide ? "next" : "prev");
        setCurrentSlide(i);
        resetSlideTimer();
    };

    useEffect(() => {
        const timer = setInterval(
            () => setActiveTestimonial((p) => (p + 1) % testimonials.length),
            5000,
        );
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <Head title="HotelMS — Hotel Management System" />

            {/* ───── NAVBAR ───── */}
            <nav
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
                    scrolled
                        ? "bg-cream/90 backdrop-blur-xl shadow-lg shadow-charcoal/5 border-b border-brand-blue/5"
                        : "bg-transparent"
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
                    <a href="#" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-lg bg-brand-blue flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <svg
                                className="w-5 h-5 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                                />
                            </svg>
                        </div>
                        <span
                            className={`font-display text-xl font-bold tracking-tight transition-colors duration-500 ${
                                scrolled ? "text-black" : "text-white"
                            }`}
                        >
                            HotelMS
                        </span>
                    </a>

                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                className={`relative text-sm font-medium transition-colors duration-500 px-4 py-2 rounded-lg ${
                                    scrolled
                                        ? "text-black hover:text-brand-blue hover:bg-brand-blue/5"
                                        : "text-white hover:text-brand-blue hover:bg-brand-blue/5"
                                }`}
                            >
                                {l.label}
                            </a>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-3">
                        {auth?.user ? (
                            <Link
                                href={route("user.dashboard")}
                                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:-translate-y-0.5 ${
                                    scrolled
                                        ? "bg-brand-blue text-white hover:bg-brand-blue/90"
                                        : "bg-brand-blue text-white hover:bg-brand-blue/90"
                                }`}
                            >
                                Dashboard
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="2"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                    />
                                </svg>
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route("login")}
                                    className={`text-sm font-medium transition-colors duration-500 px-3 py-2 ${
                                        scrolled
                                            ? "text-black hover:text-brand-blue"
                                            : "text-white hover:text-brand-blue"
                                    }`}
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route("login")}
                                    className="inline-flex items-center gap-2 bg-brand-blue text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-blue/90 transition-all duration-300 shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:-translate-y-0.5"
                                >
                                    Get Started
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                        />
                                    </svg>
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className={`lg:hidden p-2 transition-colors duration-500 ${
                            scrolled ? "text-black" : "text-white"
                        }`}
                    >
                        {mobileOpen ? (
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 9h16.5m-16.5 6.75h16.5"
                                />
                            </svg>
                        )}
                    </button>
                </div>

                {mobileOpen && (
                    <div className="lg:hidden bg-cream/98 backdrop-blur-xl border-t border-brand-blue/5 animate-fade-in-down">
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((l) => (
                                <a
                                    key={l.href}
                                    href={l.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-4 py-2.5 rounded-lg text-sm font-medium text-charcoal/70 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors"
                                >
                                    {l.label}
                                </a>
                            ))}
                            <div className="border-t border-gray-200 mt-3 pt-3 space-y-2">
                                {auth?.user ? (
                                    <Link
                                        href={route("user.dashboard")}
                                        className="block text-center bg-brand-blue text-white px-6 py-3 rounded-xl text-sm font-semibold"
                                    >
                                        Go to Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route("login")}
                                            className="block text-center border border-brand-blue text-brand-blue px-6 py-3 rounded-xl text-sm font-semibold"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route("login")}
                                            className="block text-center bg-brand-blue text-white px-6 py-3 rounded-xl text-sm font-semibold"
                                        >
                                            Get Started Free
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </nav>

            {/* ───── HERO CAROUSEL ───── */}
            <section className="relative h-screen min-h-[700px] overflow-hidden bg-charcoal">
                {heroSlides.map((slide, i) => (
                    <div
                        key={i}
                        className={`carousel-slide transition-opacity duration-1000 ease-in-out ${i === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
                    >
                        <img
                            src={slide.image}
                            alt=""
                            className="animate-ken-burns"
                            style={{
                                animationDuration:
                                    i === currentSlide ? "20s" : "0s",
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-charcoal/20" />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                    </div>
                ))}

                <div className="absolute inset-0 z-20 flex items-center">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                        <div className="max-w-2xl" key={currentSlide}>
                            <div
                                className="animate-text-slide-up"
                                style={{ animationDelay: "0.1s" }}
                            >
                                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                                    <span className="w-2 h-2 rounded-full bg-gold-sage animate-pulse" />
                                    <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">
                                        {heroSlides[currentSlide].tagline}
                                    </span>
                                </span>
                            </div>
                            <h1
                                className="animate-text-slide-up font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight"
                                style={{ animationDelay: "0.25s" }}
                            >
                                {heroSlides[currentSlide].title}
                            </h1>
                            <p
                                className="animate-text-slide-up mt-6 text-lg text-white/70 leading-relaxed max-w-lg"
                                style={{ animationDelay: "0.4s" }}
                            >
                                {heroSlides[currentSlide].subtitle}
                            </p>
                            <div
                                className="animate-text-slide-up mt-10 flex flex-col sm:flex-row gap-4"
                                style={{ animationDelay: "0.55s" }}
                            >
                                {auth?.user ? (
                                    <Link
                                        href={route("user.dashboard")}
                                        className="inline-flex items-center justify-center gap-2.5 bg-white text-charcoal px-8 py-4 rounded-xl text-base font-semibold hover:bg-white/90 transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:-translate-y-0.5"
                                    >
                                        Go to Dashboard
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="2"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                            />
                                        </svg>
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route("login")}
                                            className="inline-flex items-center justify-center gap-2.5 bg-white text-charcoal px-8 py-4 rounded-xl text-base font-semibold hover:bg-white/90 transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:-translate-y-0.5"
                                        >
                                            Start Free Trial
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="2"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                                />
                                            </svg>
                                        </Link>
                                        <Link
                                            href={route("login")}
                                            className="inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-base font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="1.5"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z"
                                                />
                                            </svg>
                                            Log in
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 z-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                        <div className="flex items-end justify-between">
                            <div className="flex items-center gap-3">
                                {heroSlides.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => goToSlide(i)}
                                        className="group relative h-1 rounded-full overflow-hidden transition-all duration-500"
                                        style={{
                                            width:
                                                i === currentSlide
                                                    ? "64px"
                                                    : "32px",
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-white/20 rounded-full" />
                                        {i === currentSlide && (
                                            <div className="absolute inset-0 bg-white rounded-full animate-[progress-fill_6s_linear]" />
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className="hidden sm:flex items-center gap-2">
                                <span className="text-sm font-bold text-white/60">
                                    {String(currentSlide + 1).padStart(2, "0")}
                                </span>
                                <span className="w-8 h-px bg-white/30" />
                                <span className="text-sm text-white/40">
                                    {String(heroSlides.length).padStart(2, "0")}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute top-1/2 right-8 z-20 -translate-y-1/2 hidden lg:flex flex-col gap-3">
                    <button
                        onClick={() => {
                            setSlideDirection("prev");
                            setCurrentSlide(
                                (p) =>
                                    (p - 1 + heroSlides.length) %
                                    heroSlides.length,
                            );
                            resetSlideTimer();
                        }}
                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 19.5L8.25 12l7.5-7.5"
                            />
                        </svg>
                    </button>
                    <button
                        onClick={() => {
                            setSlideDirection("next");
                            setCurrentSlide((p) => (p + 1) % heroSlides.length);
                            resetSlideTimer();
                        }}
                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M8.25 4.5l7.5 7.5-7.5 7.5"
                            />
                        </svg>
                    </button>
                </div>
            </section>

            {/* ───── TRUST STRIP ───── */}
            <section className="bg-white py-10 border-b border-gray-100 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <p className="text-center text-xs font-semibold text-muted/50 uppercase tracking-[0.25em] mb-8">
                            Trusted by leading hospitality brands
                        </p>
                        <div className="relative flex overflow-hidden">
                            <div className="flex items-center gap-16 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
                                {[
                                    "Marriott",
                                    "Taj",
                                    "Oberoi",
                                    "ITC",
                                    "Hyatt",
                                    "Radisson",
                                    "Marriott",
                                    "Taj",
                                    "Oberoi",
                                    "ITC",
                                    "Hyatt",
                                    "Radisson",
                                ].map((brand, i) => (
                                    <span
                                        key={i}
                                        className="font-display text-2xl font-bold text-charcoal/20 hover:text-charcoal/40 transition-colors cursor-default shrink-0"
                                    >
                                        {brand}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* ───── ABOUT US ───── */}
            <section
                id="about"
                className="py-24 bg-cream relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-blue/3 blur-3xl -translate-y-1/2 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold-sage/5 blur-3xl translate-y-1/3 -translate-x-1/4" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <AnimatedSection animation="animate-slide-in-left">
                            <div className="relative">
                                <div className="absolute -inset-3 bg-gradient-to-br from-brand-blue/10 to-gold-sage/10 rounded-3xl blur-xl" />
                                <div className="relative grid grid-cols-2 gap-4">
                                    <div className="space-y-4">
                                        <div className="rounded-2xl overflow-hidden h-52 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img
                                                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop"
                                                alt="Hotel lobby"
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>
                                        <div className="rounded-2xl overflow-hidden h-36 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img
                                                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=200&fit=crop"
                                                alt="Pool"
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4 pt-8">
                                        <div className="rounded-2xl overflow-hidden h-36 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img
                                                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=200&fit=crop"
                                                alt="Dining"
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>
                                        <div className="rounded-2xl overflow-hidden h-52 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img
                                                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop"
                                                alt="Room"
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 bg-brand-blue text-white rounded-2xl px-6 py-4 shadow-xl shadow-brand-blue/20 animate-glow">
                                    <p className="font-display text-3xl font-bold">
                                        25+
                                    </p>
                                    <p className="text-sm text-white/80">
                                        Years of Excellence
                                    </p>
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection animation="animate-slide-in-right">
                            <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                                About Us
                            </span>
                            <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight">
                                A Legacy of
                                <br />
                                <span className="text-brand-blue">
                                    Hospitality Excellence
                                </span>
                            </h2>
                            <p className="mt-6 text-muted leading-relaxed">
                                For over two decades, we have been at the
                                forefront of hospitality management, blending
                                warm Indian traditions with modern technology to
                                create unforgettable guest experiences.
                            </p>
                            <p className="mt-4 text-muted leading-relaxed">
                                Our platform was born from years of
                                understanding what hotels truly need — not just
                                software, but a partner in delivering
                                world-class service every single day.
                            </p>
                            <div className="mt-8 grid grid-cols-3 gap-4">
                                {[
                                    { val: "500+", label: "Hotels" },
                                    { val: "50K+", label: "Guests Monthly" },
                                    { val: "98%", label: "Satisfaction" },
                                ].map((s) => (
                                    <div
                                        key={s.label}
                                        className="text-center p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        <p className="font-display text-2xl font-bold text-brand-blue">
                                            {s.val}
                                        </p>
                                        <p className="text-xs text-muted mt-1">
                                            {s.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* ───── ROOMS & SUITES (3D Tilt Cards) ───── */}
            <section id="rooms" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                            Accommodation
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Our Rooms & Suites
                        </h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">
                            Discover beautifully designed spaces that blend
                            comfort with elegance for every type of traveller.
                        </p>
                    </AnimatedSection>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {roomTypes.map((room, i) => (
                            <AnimatedSection
                                key={room.name}
                                delay={`delay-${i * 100 + 100}`}
                            >
                                <RoomCard3D room={room} />
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── FACILITIES (Magnetic + Morph) ───── */}
            <section
                id="facilities"
                className="py-24 bg-cream relative overflow-hidden"
            >
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-blue/3 blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">
                            Amenities
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            World-Class Facilities
                        </h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">
                            Everything you need for a memorable stay, all under
                            one roof.
                        </p>
                    </AnimatedSection>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {facilities.map((f, i) => (
                            <AnimatedSection
                                key={f.title}
                                delay={`delay-${(i % 4) * 100 + 100}`}
                            >
                                <div
                                    className="group relative bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-brand-blue/20 hover:shadow-xl hover:shadow-brand-blue/5 transition-all duration-500 text-center hover:-translate-y-2 h-full overflow-hidden cursor-default"
                                    onMouseEnter={() => setFacilityHover(i)}
                                    onMouseLeave={() => setFacilityHover(null)}
                                >
                                    <div
                                        className={`absolute -inset-1 bg-gradient-to-br from-brand-blue/10 to-gold-sage/10 rounded-3xl transition-opacity duration-500 ${facilityHover === i ? "opacity-100" : "opacity-0"}`}
                                    />
                                    <div className="relative">
                                        <div
                                            className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-3xl mb-4 transition-all duration-500 ${facilityHover === i ? "scale-110" : "scale-100"}`}
                                        >
                                            <span
                                                className={`transition-transform duration-500 ${facilityHover === i ? "animate-morph bg-brand-blue/5" : ""} w-16 h-16 flex items-center justify-center rounded-2xl`}
                                            >
                                                {f.icon}
                                            </span>
                                        </div>
                                        <h3 className="font-display text-base font-bold text-charcoal mb-2">
                                            {f.title}
                                        </h3>
                                        <p className="text-muted text-xs leading-relaxed">
                                            {f.desc}
                                        </p>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── BOOKING FORM ───── */}
            <section className="py-24 bg-brand-blue relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
                    <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-gold-sage/10 blur-3xl" />
                </div>
                <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-12">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">
                            Reservations
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                            Book Your Stay
                        </h2>
                        <p className="mt-4 text-brand-blue-light/70 max-w-xl mx-auto text-lg">
                            Reserve your perfect room in just a few clicks.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection delay="delay-200">
                        <div className="bg-white rounded-3xl shadow-2xl shadow-brand-blue/20 p-6 sm:p-8">
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                        Check-in Date
                                    </label>
                                    <input
                                        type="date"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                        Check-out Date
                                    </label>
                                    <input
                                        type="date"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                        Guests
                                    </label>
                                    <select className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all">
                                        <option>1 Adult</option>
                                        <option>2 Adults</option>
                                        <option>2 Adults, 1 Child</option>
                                        <option>2 Adults, 2 Children</option>
                                        <option>Family (4)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                        Room Type
                                    </label>
                                    <select className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all">
                                        <option>Deluxe Room</option>
                                        <option>Premium Suite</option>
                                        <option>Royal Suite</option>
                                        <option>Family Room</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mt-5 flex flex-col sm:flex-row items-center gap-4">
                                <Link
                                    href={route("login")}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-terracotta text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-terracotta/90 transition-all shadow-lg shadow-terracotta/20 hover:-translate-y-0.5"
                                >
                                    Check Availability
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                        />
                                    </svg>
                                </Link>
                                <p className="text-xs text-muted">
                                    No prepayment needed. Pay at the property.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* ───── SERVICES (Curtain Reveal) ───── */}
            <section id="services" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                            Our Services
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Everything Your Hotel Needs
                        </h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">
                            A complete, integrated platform that covers every
                            aspect of modern hotel operations.
                        </p>
                    </AnimatedSection>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((s, i) => (
                            <AnimatedSection
                                key={s.title}
                                delay={`delay-${(i % 3) * 100 + 100}`}
                            >
                                <div
                                    className="group relative h-full rounded-2xl border border-gray-200/80 bg-cream/50 overflow-hidden hover:border-brand-blue/20 hover:shadow-xl hover:shadow-brand-blue/5 transition-all duration-500 hover:-translate-y-1 cursor-default"
                                    onMouseEnter={() => setServiceHover(i)}
                                    onMouseLeave={() => setServiceHover(null)}
                                >
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue to-gold-sage transform origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100" />
                                    <div className="relative p-7">
                                        <div className="flex items-start gap-5">
                                            <div className="shrink-0">
                                                <div className="w-14 h-14 rounded-2xl bg-brand-blue/8 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-500 group-hover:rotate-3 group-hover:scale-110">
                                                    {s.icon}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-display text-xl font-bold text-charcoal mb-2 group-hover:text-brand-blue transition-colors duration-300">
                                                    {s.title}
                                                </h3>
                                                <p className="text-muted text-sm leading-relaxed">
                                                    {s.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── OFFERS (Coupon Style) ───── */}
            <section id="offers" className="py-24 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                            Special Offers
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Exclusive Deals & Packages
                        </h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">
                            Take advantage of our limited-time offers designed
                            to give you more value.
                        </p>
                    </AnimatedSection>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {offers.map((o, i) => (
                            <AnimatedSection
                                key={o.title}
                                delay={`delay-${i * 100 + 100}`}
                            >
                                <div className="group relative">
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-br ${o.gradient} rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 blur-xl`}
                                    />
                                    <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500 hover:-translate-y-1">
                                        <div
                                            className={`h-2 bg-gradient-to-r ${o.gradient}`}
                                        />
                                        <div className="p-7">
                                            <div className="flex items-start justify-between mb-4">
                                                <div
                                                    className={`inline-flex items-center bg-gradient-to-r ${o.gradient} text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider`}
                                                >
                                                    {o.code}
                                                </div>
                                                <p className="font-display text-2xl font-bold text-terracotta">
                                                    {o.discount}
                                                </p>
                                            </div>
                                            <h3 className="font-display text-xl font-bold text-charcoal mb-2">
                                                {o.title}
                                            </h3>
                                            <p className="text-muted text-sm leading-relaxed mb-5">
                                                {o.desc}
                                            </p>
                                            <div className="flex items-center justify-between pt-4 border-t border-dashed border-gray-200">
                                                <span className="text-xs text-muted">
                                                    {o.valid}
                                                </span>
                                                <Link
                                                    href={route("login")}
                                                    className="text-xs font-semibold text-brand-blue hover:text-brand-blue-dark transition-colors flex items-center gap-1 group/link"
                                                >
                                                    Book Now
                                                    <svg
                                                        className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                                        />
                                                    </svg>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── HOW IT WORKS ───── */}
            <section
                id="how-it-works"
                className="py-24 bg-brand-blue relative overflow-hidden"
            >
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-white/5 blur-2xl" />
                    <div className="absolute bottom-10 right-20 w-60 h-60 rounded-full bg-white/5 blur-3xl" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">
                            How It Works
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                            Up and Running in Minutes
                        </h2>
                        <p className="mt-4 text-brand-blue-light/80 max-w-2xl mx-auto text-lg">
                            No complex setup. No training manuals. Just simple,
                            intuitive steps.
                        </p>
                    </AnimatedSection>
                    <div className="grid md:grid-cols-3 gap-8 relative">
                        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-white/10" />
                        {steps.map((s, i) => (
                            <AnimatedSection
                                key={s.num}
                                delay={`delay-${i * 200 + 100}`}
                            >
                                <div className="relative text-center">
                                    <div className="inline-flex w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm items-center justify-center mb-6 border border-white/20 hover:bg-white/15 hover:scale-110 transition-all duration-500">
                                        <span className="font-display text-3xl font-bold text-gold-sage">
                                            {s.num}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-white mb-3">
                                        {s.title}
                                    </h3>
                                    <p className="text-brand-blue-light/70 text-sm leading-relaxed max-w-xs mx-auto">
                                        {s.desc}
                                    </p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── STAFF ───── */}
            <section id="staff" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">
                            Meet The Team
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Our Expert Staff
                        </h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">
                            Passionate professionals dedicated to making your
                            experience extraordinary.
                        </p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {staff.map((s, i) => (
                            <AnimatedSection
                                key={s.name}
                                delay={`delay-${i * 100 + 100}`}
                            >
                                <div className="group relative rounded-2xl overflow-hidden bg-cream/50 border border-gray-200/80 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500 hover:-translate-y-2">
                                    <div className="relative h-72 overflow-hidden">
                                        <img
                                            src={s.image}
                                            alt={s.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                                        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                            <p className="text-xs text-gold-sage font-semibold uppercase tracking-wider mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                                {s.exp}
                                            </p>
                                            <h3 className="font-display text-lg font-bold text-white">
                                                {s.name}
                                            </h3>
                                            <p className="text-sm text-white/70">
                                                {s.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── TESTIMONIALS ───── */}
            <section id="testimonials" className="py-24 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                            Testimonials
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            What Our Clients Say
                        </h2>
                    </AnimatedSection>
                    <div className="max-w-4xl mx-auto">
                        <div className="relative bg-white rounded-3xl shadow-2xl shadow-brand-blue/5 border border-gray-100 p-8 sm:p-12 overflow-hidden">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-blue/3 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                            <svg
                                className="absolute top-8 left-8 w-14 h-14 text-brand-blue/8"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                            </svg>
                            {testimonials.map((t, i) => (
                                <div
                                    key={i}
                                    className={`${i === activeTestimonial ? "block" : "hidden"} animate-fade-in`}
                                >
                                    <div className="flex gap-1 mb-6">
                                        {Array.from({ length: t.rating }).map(
                                            (_, j) => (
                                                <svg
                                                    key={j}
                                                    className="w-5 h-5 text-gold-sage"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ),
                                        )}
                                    </div>
                                    <p className="font-display text-xl sm:text-2xl text-charcoal leading-relaxed mb-8 italic">
                                        "{t.text}"
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue font-bold text-sm">
                                            {t.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-charcoal">
                                                {t.name}
                                            </p>
                                            <p className="text-sm text-muted">
                                                {t.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div className="flex justify-center gap-2 mt-8">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveTestimonial(i)}
                                        className={`h-2 rounded-full transition-all duration-500 ${i === activeTestimonial ? "bg-brand-blue w-10" : "bg-gray-200 hover:bg-gray-300 w-2"}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ───── WHY CHOOSE US ───── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">
                            Why Choose Us
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Built Different, Built Better
                        </h2>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reasons.map((r, i) => (
                            <AnimatedSection
                                key={r.title}
                                delay={`delay-${(i % 3) * 100 + 100}`}
                            >
                                <div className="group rounded-2xl border border-gray-200/80 bg-cream/50 p-7 hover:bg-white hover:shadow-xl hover:shadow-brand-blue/5 hover:-translate-y-1 transition-all duration-500 h-full cursor-default">
                                    <span className="text-3xl mb-4 block group-hover:scale-125 group-hover:rotate-6 transition-transform duration-500">
                                        {r.icon}
                                    </span>
                                    <h3 className="font-display text-lg font-bold text-charcoal mb-2 group-hover:text-brand-blue transition-colors duration-300">
                                        {r.title}
                                    </h3>
                                    <p className="text-muted text-sm leading-relaxed">
                                        {r.desc}
                                    </p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── BLOG ───── */}
            <section id="blog" className="py-24 bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
                        <div>
                            <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                                Blog
                            </span>
                            <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                                Latest Insights
                            </h2>
                        </div>
                        <a
                            href="#"
                            className="text-sm font-semibold text-brand-blue hover:text-brand-blue-dark flex items-center gap-1 transition-colors group"
                        >
                            View All Posts
                            <svg
                                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                />
                            </svg>
                        </a>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogPosts.map((post, i) => (
                            <AnimatedSection
                                key={post.title}
                                delay={`delay-${i * 100 + 100}`}
                            >
                                <a
                                    href="#"
                                    className="group block bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:shadow-2xl hover:shadow-brand-blue/5 transition-all duration-500 hover:-translate-y-1 h-full"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-charcoal text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                                            {post.category}
                                        </span>
                                    </div>
                                    <div className="p-6">
                                        <p className="text-xs text-muted mb-2">
                                            {post.date}
                                        </p>
                                        <h3 className="font-display text-lg font-bold text-charcoal mb-2 group-hover:text-brand-blue transition-colors duration-300 leading-snug">
                                            {post.title}
                                        </h3>
                                        <p className="text-sm text-muted leading-relaxed line-clamp-2">
                                            {post.excerpt}
                                        </p>
                                    </div>
                                </a>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── PROJECTS ───── */}
            <section id="projects" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">
                            Projects
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Properties We Power
                        </h2>
                        <p className="mt-4 text-muted max-w-2xl mx-auto text-lg">
                            From heritage properties to beach resorts, see who
                            trusts HotelMS.
                        </p>
                    </AnimatedSection>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {projects.map((p, i) => (
                            <AnimatedSection
                                key={p.name}
                                delay={`delay-${i * 100 + 100}`}
                            >
                                <div className="group relative rounded-2xl overflow-hidden h-72 cursor-pointer">
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        <p className="text-xs text-gold-sage font-semibold uppercase tracking-wider mb-1">
                                            {p.rooms} Rooms
                                        </p>
                                        <h3 className="font-display text-lg font-bold text-white">
                                            {p.name}
                                        </h3>
                                        <p className="text-sm text-white/70">
                                            {p.location}
                                        </p>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── FINAL CTA ───── */}
            <section
                id="contact"
                className="py-24 bg-charcoal relative overflow-hidden"
            >
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-brand-blue/10 blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-terracotta/5 blur-3xl" />
                </div>
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4">
                            Ready to Begin?
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            Transform Your Hotel
                            <br />
                            <span className="text-gradient">
                                Starting Today
                            </span>
                        </h2>
                        <p className="mt-6 text-lg text-white/60 max-w-xl mx-auto">
                            Join hundreds of hotels already using HotelMS to
                            elevate their operations and delight their guests.
                        </p>
                        {!auth?.user && (
                            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    href={route("login")}
                                    className="inline-flex items-center gap-2.5 bg-terracotta text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-terracotta/90 transition-all duration-300 shadow-xl shadow-terracotta/30 hover:-translate-y-0.5 hover:shadow-terracotta/40"
                                >
                                    Get Started Free
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                        />
                                    </svg>
                                </Link>
                                <a
                                    href="mailto:hello@hotelms.com"
                                    className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-base font-medium group"
                                >
                                    <svg
                                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                        />
                                    </svg>
                                    Talk to Sales
                                </a>
                            </div>
                        )}
                    </AnimatedSection>
                </div>
            </section>

            {/* ───── FOOTER ───── */}
            <footer className="bg-charcoal border-t border-white/10 pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-2.5 mb-4">
                                <div className="w-9 h-9 rounded-lg bg-brand-blue flex items-center justify-center">
                                    <svg
                                        className="w-5 h-5 text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                                        />
                                    </svg>
                                </div>
                                <span className="font-display text-xl font-bold text-white">
                                    HotelMS
                                </span>
                            </div>
                            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                                The all-in-one hotel management platform built
                                for modern hospitality. Trusted by 500+
                                properties worldwide.
                            </p>
                            <div className="flex gap-3 mt-5">
                                {[
                                    <svg
                                        key="fb"
                                        className="w-4 h-4"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>,
                                    <svg
                                        key="tw"
                                        className="w-4 h-4"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                    </svg>,
                                    <svg
                                        key="in"
                                        className="w-4 h-4"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>,
                                ].map((icon, i) => (
                                    <a
                                        key={i}
                                        href="#"
                                        className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:bg-brand-blue hover:text-white transition-all duration-300"
                                    >
                                        {icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                        {[
                            {
                                title: "Product",
                                links: [
                                    "Features",
                                    "Pricing",
                                    "Integrations",
                                    "API Docs",
                                    "Changelog",
                                ],
                            },
                            {
                                title: "Company",
                                links: [
                                    "About Us",
                                    "Careers",
                                    "Partners",
                                    "Press Kit",
                                    "Contact",
                                ],
                            },
                            {
                                title: "Resources",
                                links: [
                                    "Blog",
                                    "Case Studies",
                                    "Help Center",
                                    "Webinars",
                                    "Status",
                                ],
                            },
                        ].map((col) => (
                            <div key={col.title}>
                                <h4 className="font-semibold text-white text-sm mb-4">
                                    {col.title}
                                </h4>
                                <ul className="space-y-2.5">
                                    {col.links.map((link) => (
                                        <li key={link}>
                                            <a
                                                href="#"
                                                className="text-sm text-white/40 hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-white/30">
                        <p>
                            &copy; {new Date().getFullYear()} HotelMS. All
                            rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Privacy Policy
                            </a>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Terms of Service
                            </a>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* ───── MOBILE STICKY CTA ───── */}
            {!auth?.user && (
                <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-3 safe-area-bottom">
                    <Link
                        href={route("login")}
                        className="block w-full text-center bg-brand-blue text-white py-3 rounded-xl text-sm font-semibold shadow-lg shadow-brand-blue/20"
                    >
                        Start Free Trial
                    </Link>
                </div>
            )}
        </>
    );
}

function RoomCard3D({ room }) {
    const { ref, style, handleMouseMove, handleMouseLeave } = useTilt(10);
    const [hovered, setHovered] = useState(false);

    return (
        <div
            ref={ref}
            style={style}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                handleMouseLeave();
                setHovered(false);
            }}
            onMouseEnter={() => setHovered(true)}
            className="relative bg-cream/50 rounded-2xl border border-gray-200/80 overflow-hidden h-full flex flex-col cursor-default group"
        >
            <div className="relative h-52 overflow-hidden">
                <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div
                    className={`absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-charcoal px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {room.price}
                    <span className="font-normal text-muted">/night</span>
                </div>
                {hovered && (
                    <div className="absolute bottom-3 left-3 right-3 animate-fade-in-up">
                        <Link
                            href={route("login")}
                            className="block w-full text-center bg-white/95 backdrop-blur-sm text-charcoal py-2 rounded-lg text-xs font-semibold hover:bg-white transition-colors"
                        >
                            Book Now
                        </Link>
                    </div>
                )}
            </div>
            <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-lg font-bold text-charcoal mb-1 group-hover:text-brand-blue transition-colors duration-300">
                    {room.name}
                </h3>
                <div className="flex items-center gap-3 text-xs text-muted mb-3">
                    <span>{room.size}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span>{room.guests}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                    {room.features.map((f) => (
                        <span
                            key={f}
                            className="text-[10px] font-medium bg-brand-blue/5 text-brand-blue px-2 py-0.5 rounded-full group-hover:bg-brand-blue/10 transition-colors duration-300"
                        >
                            {f}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
