import { useState, useEffect, useRef, useCallback } from "react";
import { Head, Link } from "@inertiajs/react";
import PublicLayout from "@/Layouts/PublicLayout";
import Button from "@/Components/ui/Button";
import Badge from "@/Components/ui/Badge";
import { cn } from "@/lib/utils";

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.unobserve(el);
                }
            },
            { threshold },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    return [ref, inView];
}

function AnimatedSection({
    children,
    className,
    delay = 0,
    threshold = 0.15,
    as: Tag = "section",
}) {
    const [ref, inView] = useInView(threshold);
    return (
        <Tag
            ref={ref}
            className={cn(
                "transition-all duration-700 ease-out",
                inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8",
                delay && `delay-${Math.min(delay, 1200)}`,
                className,
            )}
        >
            {children}
        </Tag>
    );
}

const roomTypesData = [
    {
        id: 1,
        name: "Deluxe King Room",
        price: 320,
        size: "42 m²",
        capacity: 2,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=500&fit=crop",
        features: [
            "King Bed",
            "City View",
            "Rain Shower",
            "Mini Bar",
            "Smart TV",
            "WiFi",
        ],
        description:
            "Elegant room with a king-sized bed, marble bathroom, and stunning city views.",
        amenities: [
            "King Bed",
            "City View",
            "Rain Shower",
            "Mini Bar",
            "Smart TV",
            "WiFi",
        ],
    },
    {
        id: 2,
        name: "Executive Suite",
        price: 520,
        size: "65 m²",
        capacity: 3,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
        features: [
            "King Bed",
            "Sea View",
            "Jacuzzi",
            "Living Room",
            "Butler Service",
            "Nespresso",
        ],
        description:
            "Spacious suite with separate living area, panoramic sea views, and personalized butler service.",
        amenities: [
            "King Bed",
            "Sea View",
            "Jacuzzi",
            "Living Room",
            "Butler Service",
            "Nespresso",
        ],
    },
    {
        id: 3,
        name: "Presidential Suite",
        price: 1200,
        size: "120 m²",
        capacity: 4,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",
        features: [
            "King Bed",
            "Panoramic View",
            "Private Pool",
            "Dining Room",
            "Study",
            "Piano Lounge",
        ],
        description:
            "Our most prestigious accommodation featuring a private pool, panoramic views, and a dedicated concierge.",
        amenities: [
            "King Bed",
            "Panoramic View",
            "Private Pool",
            "Dining Room",
            "Study",
            "Piano Lounge",
        ],
    },
    {
        id: 4,
        name: "Twin Deluxe Room",
        price: 290,
        size: "38 m²",
        capacity: 2,
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&h=500&fit=crop",
        features: [
            "Twin Beds",
            "Garden View",
            "Rain Shower",
            "Work Desk",
            "Smart TV",
            "WiFi",
        ],
        description:
            "Perfect for colleagues or friends, with twin beds, garden views, and a dedicated work desk.",
        amenities: [
            "Twin Beds",
            "Garden View",
            "Rain Shower",
            "Work Desk",
            "Smart TV",
            "WiFi",
        ],
    },
    {
        id: 5,
        name: "Family Suite",
        price: 450,
        size: "80 m²",
        capacity: 5,
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=500&fit=crop",
        features: [
            "2 Queen Beds",
            "Pool View",
            "Kitchenette",
            "Kids Area",
            "Sofa Bed",
            "WiFi",
        ],
        description:
            "Designed for families with separate sleeping areas, a kitchenette, and a dedicated kids zone.",
        amenities: [
            "2 Queen Beds",
            "Pool View",
            "Kitchenette",
            "Kids Area",
            "Sofa Bed",
            "WiFi",
        ],
    },
    {
        id: 6,
        name: "Penthouse Suite",
        price: 2000,
        size: "200 m²",
        capacity: 6,
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=500&fit=crop",
        features: [
            "2 King Beds",
            "360° View",
            "Private Terrace",
            "Infinity Pool",
            "Cinema Room",
            "Helipad Access",
        ],
        description:
            "The ultimate luxury experience atop the hotel with a private terrace, infinity pool, and helicopter access.",
        amenities: [
            "2 King Beds",
            "360° View",
            "Private Terrace",
            "Infinity Pool",
            "Cinema Room",
            "Helipad Access",
        ],
    },
];

const ratePlans = [
    {
        name: "Bed & Breakfast",
        price: "+$40/night",
        description: "Full buffet breakfast for two",
        badge: "Popular",
    },
    {
        name: "Half Board",
        price: "+$95/night",
        description: "Breakfast and dinner included",
        badge: "Best Value",
    },
    {
        name: "Full Board",
        price: "+$150/night",
        description: "All meals included daily",
        badge: "",
    },
    {
        name: "All Inclusive",
        price: "+$250/night",
        description: "Unlimited dining, drinks, and activities",
        badge: "Premium",
    },
    {
        name: "Romance Package",
        price: "+$180/night",
        description: "Champagne, roses, spa credit, late checkout",
        badge: "",
    },
    {
        name: "Executive Lounge",
        price: "+$75/night",
        description: "Access to executive lounge with cocktails",
        badge: "",
    },
];

const faqs = [
    {
        q: "What is the check-in / check-out time?",
        a: "Check-in is from 3:00 PM and check-out is until 12:00 PM noon. Early check-in and late check-out are subject to availability and may incur additional charges.",
    },
    {
        q: "Can I request a specific room or view?",
        a: "Absolutely. You can note your preference during booking. While we cannot guarantee specific room numbers, we will do our best to accommodate your request based on availability.",
    },
    {
        q: "Do you allow pets?",
        a: "Yes, we welcome pets in select room categories. A pet fee of $75 per night applies. Please inform us at the time of booking so we can prepare your room accordingly.",
    },
    {
        q: "Is parking available?",
        a: "We offer valet parking at $45 per night and self-parking at $25 per night. Both options include in-and-out privileges.",
    },
    {
        q: "Do you offer airport transfers?",
        a: "Yes, we provide luxury airport transfers. A sedan transfer is $85 and an executive SUV is $150 per trip. Please book at least 24 hours in advance.",
    },
    {
        q: "What amenities are included with my stay?",
        a: "All guests enjoy complimentary WiFi, access to our fitness center and rooftop pool, in-room safe, Smart TV, and premium toiletries. Select suites include additional amenities.",
    },
    {
        q: "Is there a minimum stay requirement?",
        a: "During peak seasons and holidays, a minimum stay of 2-3 nights may be required. Standard bookings have no minimum stay requirement.",
    },
    {
        q: "Can I cancel or modify my reservation?",
        a: "Our flexible cancellation policy allows free cancellation up to 48 hours before check-in. Within 48 hours, a one-night charge applies. Non-refundable rates are clearly marked.",
    },
];

const availabilityDays = Array.from({ length: 31 }, (_, i) => {
    const d = new Date(2026, 6, 29 + i);
    const available = Math.random() > 0.3;
    return {
        day: d.getDate(),
        month: d.toLocaleString("en", { month: "short" }),
        available,
        date: d,
    };
});

export default function Rooms({ roomTypes = roomTypesData, amenities = [] }) {
    const [filterPriceMin, setFilterPriceMin] = useState(0);
    const [filterPriceMax, setFilterPriceMax] = useState(5000);
    const [filterType, setFilterType] = useState("");
    const [filterCapacity, setFilterCapacity] = useState(0);
    const [filterView, setFilterView] = useState("");
    const [compareOpen, setCompareOpen] = useState(false);
    const [compareIds, setCompareIds] = useState([]);
    const [openFaq, setOpenFaq] = useState(null);
    const [priceRange, setPriceRange] = useState(2000);

    const data = roomTypes.length ? roomTypes : roomTypesData;

    const filteredRooms = data.filter((r) => {
        if (r.price < filterPriceMin || r.price > filterPriceMax) return false;
        if (
            filterType &&
            !r.name.toLowerCase().includes(filterType.toLowerCase())
        )
            return false;
        if (filterCapacity && r.capacity < filterCapacity) return false;
        if (filterView) {
            const viewMatch = r.features.some((f) =>
                f.toLowerCase().includes(filterView.toLowerCase()),
            );
            if (!viewMatch) return false;
        }
        return true;
    });

    const toggleCompare = (id) => {
        setCompareIds((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : prev.length < 3
                  ? [...prev, id]
                  : prev,
        );
    };

    return (
        <PublicLayout title="Rooms & Suites">
            <Head title="Rooms & Suites" />

            {/* 1. Hero Banner */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-charcoal">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1600&h=900&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-40 animate-hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-accent-blue/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
                </div>
                <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
                    <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4 animate-fade-in-up">
                        Luxury Accommodations
                    </span>
                    <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-text-slide-up">
                        Rooms & Suites
                    </h1>
                    <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                        Discover unparalleled comfort and elegance in every
                        space we offer.
                    </p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up delay-400">
                        <a
                            href="#listing"
                            className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-8 py-4 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl hover:-translate-y-0.5"
                        >
                            Explore Rooms
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2.5"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                                />
                            </svg>
                        </a>
                        <a
                            href="#pricing"
                            className="inline-flex items-center gap-2.5 border border-white/30 text-white/90 px-8 py-4 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all duration-300"
                        >
                            View Rates
                        </a>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
            </section>

            {/* 2. Filters & Search */}
            <AnimatedSection
                className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
                threshold={0.1}
            >
                <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl shadow-charcoal/5 border border-gray-100 p-6 sm:p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                Price Range
                            </label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    placeholder="Min"
                                    value={filterPriceMin || ""}
                                    onChange={(e) =>
                                        setFilterPriceMin(
                                            Number(e.target.value) || 0,
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                                />
                                <span className="text-muted text-xs">—</span>
                                <input
                                    type="number"
                                    placeholder="Max"
                                    value={
                                        filterPriceMax >= 5000
                                            ? ""
                                            : filterPriceMax
                                    }
                                    onChange={(e) =>
                                        setFilterPriceMax(
                                            Number(e.target.value) || 5000,
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                Room Type
                            </label>
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                            >
                                <option value="">All Types</option>
                                <option value="deluxe">Deluxe</option>
                                <option value="suite">Suite</option>
                                <option value="twin">Twin</option>
                                <option value="family">Family</option>
                                <option value="penthouse">Penthouse</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                Guest Capacity
                            </label>
                            <select
                                value={filterCapacity}
                                onChange={(e) =>
                                    setFilterCapacity(Number(e.target.value))
                                }
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                            >
                                <option value={0}>Any</option>
                                <option value={1}>1 Guest</option>
                                <option value={2}>2 Guests</option>
                                <option value={3}>3 Guests</option>
                                <option value={4}>4 Guests</option>
                                <option value={5}>5+ Guests</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-charcoal mb-1.5">
                                View Type
                            </label>
                            <select
                                value={filterView}
                                onChange={(e) => setFilterView(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-charcoal focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                            >
                                <option value="">Any View</option>
                                <option value="city">City View</option>
                                <option value="sea">Sea View</option>
                                <option value="garden">Garden View</option>
                                <option value="pool">Pool View</option>
                                <option value="panoramic">Panoramic</option>
                            </select>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="primary"
                                size="md"
                                className="flex-1 bg-brand-blue hover:bg-brand-blue/90"
                                onClick={() => {}}
                            >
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
                                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                                    />
                                </svg>
                                Search
                            </Button>
                            <Button
                                variant="ghost"
                                size="md"
                                className="text-muted"
                                onClick={() => {
                                    setFilterPriceMin(0);
                                    setFilterPriceMax(5000);
                                    setFilterType("");
                                    setFilterCapacity(0);
                                    setFilterView("");
                                }}
                            >
                                Clear
                            </Button>
                        </div>
                    </div>
                </div>
            </AnimatedSection>

            {/* 3. Room Listing Grid */}
            <AnimatedSection
                id="listing"
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
                threshold={0.05}
            >
                <div className="flex flex-wrap items-center justify-between mb-10 gap-4">
                    <div>
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-2">
                            Our Collection
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Choose Your Room
                        </h2>
                    </div>
                    <div className="flex items-center gap-3">
                        {compareIds.length > 0 && (
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setCompareOpen(true)}
                            >
                                Compare ({compareIds.length})
                            </Button>
                        )}
                        <p className="text-sm text-muted">
                            {filteredRooms.length} room
                            {filteredRooms.length !== 1 && "s"} available
                        </p>
                    </div>
                </div>
                {filteredRooms.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted text-lg">
                            No rooms match your filters. Try adjusting your
                            search criteria.
                        </p>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredRooms.map((room, idx) => {
                            const isCompared = compareIds.includes(room.id);
                            return (
                                <div
                                    key={room.id}
                                    className={cn(
                                        "group bg-white rounded-3xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 card-3d",
                                        isCompared
                                            ? "border-brand-blue shadow-xl shadow-brand-blue/20"
                                            : "border-gray-100 hover:shadow-2xl hover:shadow-brand-blue/10",
                                    )}
                                    style={{ animationDelay: `${idx * 100}ms` }}
                                >
                                    <div className="relative h-52 sm:h-56 overflow-hidden">
                                        <img
                                            src={room.image}
                                            alt={room.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="absolute top-3 right-3 flex gap-1.5">
                                            <span className="bg-white/90 backdrop-blur-sm text-charcoal text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                                                {room.size}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() =>
                                                toggleCompare(room.id)
                                            }
                                            className={cn(
                                                "absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 text-xs font-bold shadow-sm",
                                                isCompared
                                                    ? "bg-brand-blue text-white scale-110"
                                                    : "bg-white/80 text-charcoal/60 hover:bg-white hover:text-brand-blue",
                                            )}
                                            title="Compare"
                                        >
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
                                                    d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
                                                />
                                            </svg>
                                        </button>
                                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                                            <div className="flex gap-1 flex-wrap">
                                                {(
                                                    room.features ||
                                                    room.amenities ||
                                                    []
                                                )
                                                    .slice(0, 3)
                                                    .map((f) => (
                                                        <span
                                                            key={f}
                                                            className="text-[10px] font-medium text-white bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full"
                                                        >
                                                            {f}
                                                        </span>
                                                    ))}
                                                {(
                                                    room.features ||
                                                    room.amenities ||
                                                    []
                                                ).length > 3 && (
                                                    <span className="text-[10px] font-medium text-white bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
                                                        +
                                                        {(
                                                            room.features ||
                                                            room.amenities ||
                                                            []
                                                        ).length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className="font-display text-xl font-bold text-charcoal group-hover:text-brand-blue transition-colors duration-300">
                                                {room.name}
                                            </h3>
                                            <div className="text-right">
                                                <p className="font-display text-2xl font-bold text-terracotta">
                                                    ${room.price}
                                                </p>
                                                <p className="text-[11px] text-muted">
                                                    per night
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-2">
                                            {room.description}
                                        </p>
                                        <div className="flex items-center gap-3 text-xs text-muted mb-4">
                                            <span className="flex items-center gap-1">
                                                <svg
                                                    className="w-3.5 h-3.5"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                                                    />
                                                </svg>
                                                {room.size}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <svg
                                                    className="w-3.5 h-3.5"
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
                                                Up to {room.capacity} guests
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5 mb-5">
                                            {room.amenities
                                                .slice(0, 4)
                                                .map((a) => (
                                                    <Badge
                                                        key={a}
                                                        variant="info"
                                                        className="bg-brand-blue/5 text-brand-blue border border-brand-blue/10"
                                                    >
                                                        {a}
                                                    </Badge>
                                                ))}
                                            {room.amenities.length > 4 && (
                                                <Badge
                                                    variant="default"
                                                    className="text-muted"
                                                >
                                                    +{room.amenities.length - 4}
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="flex gap-2">
                                            <Link
                                                href={`#room-${room.id}`}
                                                className="flex-1 text-center inline-flex items-center justify-center gap-1.5 border border-brand-blue text-brand-blue px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-blue/5 transition-all duration-300"
                                            >
                                                View Details
                                            </Link>
                                            <Link
                                                href={
                                                    route("public.rooms") +
                                                    `?book=${room.id}`
                                                }
                                                className="flex-[1.5] text-center inline-flex items-center justify-center gap-1.5 bg-terracotta text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-terracotta/90 transition-all duration-300 shadow-lg shadow-terracotta/15 hover:-translate-y-0.5"
                                            >
                                                Book Now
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
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </AnimatedSection>

            {/* 4. Room Comparison Modal */}
            {compareOpen && compareIds.length > 0 && (
                <div
                    className="fixed inset-0 z-50 overflow-y-auto"
                    role="dialog"
                    aria-modal="true"
                >
                    <div className="flex min-h-full items-center justify-center px-4 py-10">
                        <div
                            className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm"
                            onClick={() => setCompareOpen(false)}
                        />
                        <div className="relative bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
                            <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 py-4 border-b border-gray-100 rounded-t-3xl">
                                <h3 className="font-display text-xl font-bold text-charcoal">
                                    Compare Rooms
                                </h3>
                                <button
                                    onClick={() => setCompareOpen(false)}
                                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors text-muted"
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
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <div className="p-6 overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr>
                                            <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider pb-4 pr-4 w-32">
                                                Feature
                                            </th>
                                            {compareIds.map((id) => {
                                                const r = data.find(
                                                    (x) => x.id === id,
                                                );
                                                return r ? (
                                                    <th
                                                        key={id}
                                                        className="text-left pb-4 pr-4 last:pr-0"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <img
                                                                src={r.image}
                                                                alt={r.name}
                                                                className="w-14 h-10 rounded-lg object-cover"
                                                            />
                                                            <span className="font-display font-bold text-charcoal">
                                                                {r.name}
                                                            </span>
                                                        </div>
                                                    </th>
                                                ) : null;
                                            })}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            {
                                                label: "Price per night",
                                                key: "price",
                                                render: (r) => (
                                                    <span className="font-semibold text-terracotta">
                                                        ${r.price}
                                                    </span>
                                                ),
                                            },
                                            {
                                                label: "Size",
                                                key: "size",
                                                render: (r) => r.size,
                                            },
                                            {
                                                label: "Max Capacity",
                                                key: "capacity",
                                                render: (r) =>
                                                    `${r.capacity} guests`,
                                            },
                                            {
                                                label: "Description",
                                                key: "description",
                                                render: (r) => (
                                                    <span className="text-muted">
                                                        {r.description}
                                                    </span>
                                                ),
                                            },
                                            {
                                                label: "Amenities",
                                                key: "amenities",
                                                render: (r) => (
                                                    <div className="flex flex-wrap gap-1">
                                                        {r.amenities.map(
                                                            (a) => (
                                                                <Badge
                                                                    key={a}
                                                                    variant="info"
                                                                    className="bg-brand-blue/5 text-brand-blue border border-brand-blue/10 text-[10px]"
                                                                >
                                                                    {a}
                                                                </Badge>
                                                            ),
                                                        )}
                                                    </div>
                                                ),
                                            },
                                        ].map((row) => (
                                            <tr
                                                key={row.key}
                                                className="border-t border-gray-100"
                                            >
                                                <td className="text-xs font-semibold text-muted uppercase tracking-wider py-3 pr-4">
                                                    {row.label}
                                                </td>
                                                {compareIds.map((id) => {
                                                    const r = data.find(
                                                        (x) => x.id === id,
                                                    );
                                                    return r ? (
                                                        <td
                                                            key={id}
                                                            className="py-3 pr-4 last:pr-0"
                                                        >
                                                            {row.render(r)}
                                                        </td>
                                                    ) : null;
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setCompareOpen(false)}
                                >
                                    Close
                                </Button>
                                <Button
                                    variant="primary"
                                    size="sm"
                                    className="bg-terracotta hover:bg-terracotta/90 shadow-lg shadow-terracotta/15"
                                >
                                    Book Now
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 5. Pricing Table */}
            <AnimatedSection
                id="pricing"
                className="py-20 bg-brand-blue relative overflow-hidden"
                threshold={0.1}
            >
                <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-gold-sage/5 blur-3xl" />
                <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-accent-blue/10 blur-3xl" />
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-3">
                            Rate Plans
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                            Enhance Your Stay
                        </h2>
                        <p className="mt-4 text-white/60 max-w-xl mx-auto text-lg">
                            Add board upgrades and packages to your room
                            reservation
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ratePlans.map((plan, idx) => (
                            <div
                                key={plan.name}
                                className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1"
                                style={{ animationDelay: `${idx * 80}ms` }}
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="font-display text-lg font-bold text-white group-hover:text-gold-sage transition-colors duration-300">
                                        {plan.name}
                                    </h3>
                                    {plan.badge && (
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-gold-sage bg-gold-sage/10 px-2.5 py-0.5 rounded-full">
                                            {plan.badge}
                                        </span>
                                    )}
                                </div>
                                <p className="text-2xl font-bold text-gold-sage mb-2">
                                    {plan.price}
                                </p>
                                <p className="text-sm text-white/60 mb-5">
                                    {plan.description}
                                </p>
                                <Button
                                    variant="ghost"
                                    className="text-gold-sage hover:text-white hover:bg-white/10 px-0 text-sm"
                                >
                                    Add to Booking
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
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* 6. Availability Calendar Hint */}
            <AnimatedSection
                className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
                threshold={0.1}
            >
                <div className="text-center mb-12">
                    <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                        Availability
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                        Monthly Overview
                    </h2>
                    <p className="mt-4 text-muted max-w-xl mx-auto text-lg">
                        Check real-time availability for the upcoming month
                    </p>
                </div>
                <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-charcoal/5 p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-display text-xl font-bold text-charcoal">
                            July – August 2026
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-muted">
                            <span className="flex items-center gap-1.5">
                                <span className="w-3 h-3 rounded-full bg-success/20 border border-success/40" />
                                Available
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-3 h-3 rounded-full bg-terracotta/20 border border-terracotta/40" />
                                Limited
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-3 h-3 rounded-full bg-gray-100 border border-gray-200" />
                                Booked
                            </span>
                        </div>
                    </div>
                    <div className="grid grid-cols-7 sm:grid-cols-10 lg:grid-cols-15 gap-2">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                            (d) => (
                                <div
                                    key={d}
                                    className="text-center text-[10px] font-semibold text-muted uppercase tracking-wider py-1"
                                >
                                    {d}
                                </div>
                            ),
                        )}
                        {Array.from({ length: 2 }, (_, i) => (
                            <div key={`empty-${i}`} className="aspect-square" />
                        ))}
                        {availabilityDays.slice(0, 29).map((day, idx) => (
                            <div
                                key={idx}
                                className={cn(
                                    "aspect-square rounded-xl flex items-center justify-center text-xs font-medium transition-all duration-300 cursor-default hover:scale-110",
                                    day.available
                                        ? "bg-success/10 text-success border border-success/20 hover:bg-success/20"
                                        : idx % 7 === 5 || idx % 7 === 6
                                          ? "bg-terracotta/10 text-terracotta border border-terracotta/20"
                                          : "bg-gray-50 text-muted/40 border border-gray-100",
                                )}
                            >
                                {day.day}
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-muted mt-6 text-center">
                        Showing approximate availability.{" "}
                        <Link
                            href="#"
                            className="text-brand-blue underline underline-offset-2 hover:text-accent-blue"
                        >
                            View full calendar
                        </Link>{" "}
                        for exact dates.
                    </p>
                </div>
            </AnimatedSection>

            {/* 7. FAQs about rooms */}
            <AnimatedSection
                className="py-20 bg-cream border-t border-gray-100"
                threshold={0.1}
            >
                <div className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs font-semibold text-terracotta uppercase tracking-[0.2em] mb-3">
                            FAQ
                        </span>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
                            Frequently Asked Questions
                        </h2>
                    </div>
                    <div className="space-y-3">
                        {faqs.map((faq, idx) => (
                            <div
                                key={idx}
                                className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md hover:shadow-charcoal/5"
                            >
                                <button
                                    onClick={() =>
                                        setOpenFaq(openFaq === idx ? null : idx)
                                    }
                                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                                >
                                    <span className="font-display text-base font-bold text-charcoal pr-4">
                                        {faq.q}
                                    </span>
                                    <svg
                                        className={cn(
                                            "w-5 h-5 text-muted shrink-0 transition-transform duration-300",
                                            openFaq === idx && "rotate-180",
                                        )}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                                        />
                                    </svg>
                                </button>
                                <div
                                    className={cn(
                                        "grid transition-all duration-300 ease-in-out",
                                        openFaq === idx
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0",
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-6 pb-5 text-sm text-muted leading-relaxed">
                                            {faq.a}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* 8. CTA Section */}
            <section className="relative py-24 overflow-hidden bg-charcoal">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=700&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-brand-blue/40" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gold-sage/5 blur-3xl" />
                </div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
                    <span className="inline-block text-xs font-semibold text-gold-sage uppercase tracking-[0.2em] mb-4 animate-fade-in-up">
                        Book Your Stay
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-text-slide-up">
                        Ready for an Unforgettable Experience?
                    </h2>
                    <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200">
                        Reserve your room today and enjoy exclusive online
                        benefits, complimentary upgrades, and our signature
                        welcome amenity.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up delay-400">
                        <Link
                            href="#"
                            className="inline-flex items-center gap-2.5 bg-gold-sage text-charcoal px-10 py-4 rounded-xl text-sm font-semibold hover:bg-gold-sage/90 transition-all duration-300 shadow-2xl hover:-translate-y-0.5"
                        >
                            Book Your Stay
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2.5"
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
                            href="#"
                            className="inline-flex items-center gap-2.5 border border-white/20 text-white/80 px-8 py-4 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all duration-300"
                        >
                            Call +1 (555) 123-4567
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                                />
                            </svg>
                        </Link>
                    </div>
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-white/40 animate-fade-in-up delay-600">
                        <span className="flex items-center gap-2">
                            <svg
                                className="w-4 h-4 text-success"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            Free Cancellation
                        </span>
                        <span className="flex items-center gap-2">
                            <svg
                                className="w-4 h-4 text-success"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            Best Rate Guarantee
                        </span>
                        <span className="flex items-center gap-2">
                            <svg
                                className="w-4 h-4 text-success"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            Secure Booking
                        </span>
                        <span className="flex items-center gap-2">
                            <svg
                                className="w-4 h-4 text-success"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            Loyalty Points
                        </span>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
