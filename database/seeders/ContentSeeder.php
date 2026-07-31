<?php

namespace Database\Seeders;

use App\Models\Content;
use Illuminate\Database\Seeder;

class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $contents = [
            // ---- Home Page ----
            [
                'page' => 'home',
                'section' => 'hero_slides',
                'order' => 0,
                'data' => [
                    ['image' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop', 'tagline' => 'Welcome to HotelMS', 'title' => 'Manage Every Detail of Your Hotel', 'subtitle' => 'Enterprise-grade hotel management platform'],
                    ['image' => 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=900&fit=crop', 'tagline' => 'Luxury Redefined', 'title' => 'Elevate Guest Experiences', 'subtitle' => 'From booking to check-out, deliver seamless hospitality'],
                    ['image' => 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&h=900&fit=crop', 'tagline' => 'Smart Operations', 'title' => 'Streamline Every Workflow', 'subtitle' => 'Housekeeping, staff management, inventory — all in one place'],
                    ['image' => 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&h=900&fit=crop', 'tagline' => 'Data-Driven Insights', 'title' => 'Make Smarter Decisions', 'subtitle' => 'Real-time analytics and reports to grow your business'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'services',
                'order' => 0,
                'data' => [
                    ['title' => 'Front Desk & Reservations', 'description' => 'Streamline check-ins, check-outs, and manage reservations with an intuitive drag-and-drop interface. Reduce wait times and improve guest satisfaction.'],
                    ['title' => 'Housekeeping Management', 'description' => 'Assign tasks, track cleaning status in real-time, and ensure every room is guest-ready with our smart housekeeping dashboard.'],
                    ['title' => 'Restaurant & Room Service', 'description' => 'Manage your F&B operations from menu planning to order management. Integrate with kitchen display systems for seamless service.'],
                    ['title' => 'Staff Management', 'description' => 'Track attendance, manage shifts, handle leave requests, and optimize your workforce with comprehensive HR tools built for hospitality.'],
                    ['title' => 'Financial Reporting', 'description' => 'Get real-time insights into revenue, occupancy rates, and operational costs. Make data-driven decisions with customizable reports and analytics.'],
                    ['title' => 'Multi-Property Support', 'description' => 'Manage multiple hotels, resorts, and properties from a single dashboard. Consolidate reporting while maintaining property-specific controls.'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'steps',
                'order' => 0,
                'data' => [
                    ['num' => '01', 'title' => 'Set Up Your Property', 'description' => 'Add your hotel details, configure room types, set pricing, and define your brand identity in minutes.'],
                    ['num' => '02', 'title' => 'Configure Operations', 'description' => 'Set up housekeeping routines, staff schedules, restaurant menus, and integrate with your existing tools.'],
                    ['num' => '03', 'title' => 'Go Live & Grow', 'description' => 'Start accepting bookings, managing guests, and optimizing operations with real-time insights and analytics.'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'testimonials',
                'order' => 0,
                'data' => [
                    ['name' => 'Priya Sharma', 'role' => 'GM, The Grand Heritage', 'text' => 'HotelMS transformed our daily operations. The housekeeping module alone saved us 15 hours per week in manual coordination.', 'rating' => 5],
                    ['name' => 'James Mitchell', 'role' => 'Owner, Seaview Resorts', 'text' => 'The multi-property support is exactly what we needed. Managing three properties has never been this seamless and efficient.', 'rating' => 5],
                    ['name' => 'Aisha Rahman', 'role' => 'Operations Director, City Hotels Group', 'text' => 'The reporting and analytics give us insights we never had before. We\'ve increased our RevPAR by 23% in just six months.', 'rating' => 5],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'reasons',
                'order' => 0,
                'data' => [
                    ['title' => 'Built for Hospitality', 'description' => 'Purpose-built for hotels, resorts, and hospitality groups. Every feature is designed with real-world hotel operations in mind.'],
                    ['title' => 'Cloud-Based & Scalable', 'description' => 'Access your hotel management system from anywhere. Scales effortlessly from boutique hotels to large resort chains.'],
                    ['title' => 'Integrated Ecosystem', 'description' => 'Seamlessly connects front desk, housekeeping, F&B, and finance into one unified platform. No more switching between tools.'],
                    ['title' => '24/7 Support', 'description' => 'Our dedicated support team is available around the clock. We ensure your operations never skip a beat.'],
                    ['title' => 'Secure & Reliable', 'description' => 'Enterprise-grade security with end-to-end encryption. Your data is safe, backed up, and always available when you need it.'],
                    ['title' => 'Continuous Innovation', 'description' => 'We release updates every two weeks with new features and improvements based on real feedback from hoteliers like you.'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'blog_posts',
                'order' => 0,
                'data' => [
                    ['title' => '10 Ways to Reduce Hotel Operational Costs in 2026', 'excerpt' => 'Discover proven strategies to optimize your hotel operations and reduce costs without compromising guest experience.', 'date' => 'Jul 15, 2026', 'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'],
                    ['title' => 'The Future of Hospitality: Trends Shaping 2026', 'excerpt' => 'From AI-powered concierge to sustainable hospitality, explore the trends that are redefining the guest experience.', 'date' => 'Jul 10, 2026', 'image' => 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop'],
                    ['title' => 'Maximizing RevPAR: A Comprehensive Guide', 'excerpt' => 'Learn how to optimize your revenue management strategy with dynamic pricing, upselling, and smart inventory management.', 'date' => 'Jul 5, 2026', 'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'projects',
                'order' => 0,
                'data' => [
                    ['name' => 'The Grand Heritage', 'location' => 'Jaipur, Rajasthan', 'rooms' => 120, 'image' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop'],
                    ['name' => 'Seaview Paradise Resort', 'location' => 'Goa, India', 'rooms' => 85, 'image' => 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop'],
                    ['name' => 'Himalayan Retreat', 'location' => 'Manali, Himachal Pradesh', 'rooms' => 45, 'image' => 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop'],
                    ['name' => 'Urban Suites Business Hotel', 'location' => 'Mumbai, Maharashtra', 'rooms' => 200, 'image' => 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'room_types',
                'order' => 0,
                'data' => [
                    ['name' => 'Deluxe Room', 'price' => 120, 'size' => '320 sq ft', 'guests' => '2 Guests', 'features' => ['King Bed', 'City View', 'Free Wi-Fi', 'Mini Bar']],
                    ['name' => 'Executive Suite', 'price' => 250, 'size' => '520 sq ft', 'guests' => '3 Guests', 'features' => ['King Bed', 'Sea View', 'Living Room', 'Jacuzzi', 'Butler Service']],
                    ['name' => 'Family Room', 'price' => 180, 'size' => '450 sq ft', 'guests' => '4 Guests', 'features' => ['2 Queen Beds', 'Garden View', 'Kitchenette', 'Free Wi-Fi']],
                    ['name' => 'Presidential Suite', 'price' => 500, 'size' => '1200 sq ft', 'guests' => '4 Guests', 'features' => ['King Bed', 'Panoramic View', 'Private Pool', 'Study Room', 'Personal Chef']],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'facilities',
                'order' => 0,
                'data' => [
                    ['title' => 'Swimming Pool', 'description' => 'Temperature-controlled infinity pool with panoramic views. Open daily from 6 AM to 10 PM with dedicated pool attendants.'],
                    ['title' => 'Spa & Wellness', 'description' => 'Rejuvenate with our range of traditional and modern treatments. Featuring 8 treatment rooms, a steam room, sauna, and a fully equipped fitness center.'],
                    ['title' => 'Fine Dining', 'description' => 'Experience culinary excellence at our multi-cuisine restaurant. Our award-winning chefs create unforgettable dining experiences using the finest local ingredients.'],
                    ['title' => 'Conference Halls', 'description' => 'State-of-the-art meeting facilities for corporate events, weddings, and social gatherings. Capacity from 20 to 500 guests with full AV support.'],
                    ['title' => 'Valet Parking', 'description' => 'Secure valet parking with 24/7 surveillance. Featuring EV charging stations and dedicated parking for VIP guests.'],
                    ['title' => 'Airport Transfer', 'description' => 'Luxury airport transfer service available 24/7. Choose from our fleet of premium sedans, SUVs, or limousines.'],
                    ['title' => 'Business Center', 'description' => 'Fully equipped business center with high-speed internet, printing, scanning, and dedicated workstations for productive stays.'],
                    ['title' => 'Kids Club', 'description' => 'Supervised children\'s activity center with educational games, arts and crafts, and entertainment programs for young guests.'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'offers',
                'order' => 0,
                'data' => [
                    ['title' => 'Early Bird Special', 'discount' => '25% OFF', 'code' => 'EARLY25', 'valid' => 'Valid until Dec 31, 2026', 'description' => 'Book 30 days in advance and enjoy exclusive savings on your stay. Includes complimentary breakfast and free Wi-Fi.'],
                    ['title' => 'Weekend Getaway', 'discount' => '20% OFF', 'code' => 'WEEKEND20', 'valid' => 'Every Friday - Sunday', 'description' => 'Escape for the weekend with our special package. Includes late check-out and a complimentary dinner.'],
                    ['title' => 'Suite Upgrade', 'discount' => 'FREE UPGRADE', 'code' => 'SUITEUP', 'valid' => 'Subject to availability', 'description' => 'Book a deluxe room and get a complimentary upgrade to our executive suite. Limited time offer.'],
                ],
            ],
            [
                'page' => 'home',
                'section' => 'staff',
                'order' => 0,
                'data' => [
                    ['name' => 'Vikram Desai', 'role' => 'General Manager', 'image' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', 'exp' => '18 Years Experience'],
                    ['name' => 'Meera Joshi', 'role' => 'Head of Operations', 'image' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop', 'exp' => '14 Years Experience'],
                    ['name' => 'Arjun Nair', 'role' => 'Executive Chef', 'image' => 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop', 'exp' => '20 Years Experience'],
                    ['name' => 'Kavita Singh', 'role' => 'Guest Relations Manager', 'image' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop', 'exp' => '10 Years Experience'],
                ],
            ],

            // ---- About Page ----
            [
                'page' => 'about',
                'section' => 'stats',
                'order' => 0,
                'data' => [
                    ['label' => 'Years of Excellence', 'value' => '25+'],
                    ['label' => 'Guests Served', 'value' => '50K+'],
                    ['label' => 'Luxury Rooms', 'value' => '120+'],
                    ['label' => 'Expert Staff', 'value' => '45+'],
                ],
            ],
            [
                'page' => 'about',
                'section' => 'mission',
                'order' => 0,
                'data' => [
                    'mission' => ['title' => 'Our Mission', 'description' => 'To redefine luxury hospitality by seamlessly blending timeless elegance with modern innovation, creating unforgettable experiences for every guest while empowering hoteliers with cutting-edge technology.'],
                    'vision' => ['title' => 'Our Vision', 'description' => 'To be the world\'s most cherished hospitality management platform, setting the standard for excellence in guest experiences and operational efficiency across the globe.'],
                ],
            ],
            [
                'page' => 'about',
                'section' => 'why_choose_us',
                'order' => 0,
                'data' => [
                    ['title' => 'Prime Locations', 'description' => 'Carefully selected properties in the world\'s most desirable destinations, each offering unique experiences and breathtaking views.'],
                    ['title' => 'Exceptional Service', 'description' => 'Our renowned service standards ensure every moment of your stay is perfect, with dedicated staff attending to your every need.'],
                    ['title' => 'Luxury & Comfort', 'description' => 'Thoughtfully designed spaces with premium amenities, combining contemporary luxury with timeless comfort for an unforgettable stay.'],
                    ['title' => 'Sustainable Tourism', 'description' => 'Committed to eco-friendly practices and responsible tourism, ensuring our beautiful destinations remain pristine for generations.'],
                ],
            ],
            [
                'page' => 'about',
                'section' => 'values',
                'order' => 0,
                'data' => [
                    ['title' => 'Excellence', 'description' => 'We pursue perfection in every detail, from the thread count of our linens to the precision of our service delivery.'],
                    ['title' => 'Innovation', 'description' => 'Constantly evolving and embracing technology to enhance guest experiences and streamline operations.'],
                    ['title' => 'Integrity', 'description' => 'Operating with transparency, honesty, and ethical practices in every aspect of our business.'],
                    ['title' => 'Sustainability', 'description' => 'Committed to environmental stewardship and sustainable hospitality practices that protect our planet.'],
                    ['title' => 'Hospitality', 'description' => 'Genuine warmth and care in every interaction, making every guest feel welcomed and valued.'],
                    ['title' => 'Community', 'description' => 'Building strong relationships with local communities and contributing to their growth and prosperity.'],
                ],
            ],
            [
                'page' => 'about',
                'section' => 'awards',
                'order' => 0,
                'data' => [
                    ['title' => 'Forbes Travel Guide', 'subtitle' => 'Five-Star Award', 'year' => '2024, 2025, 2026'],
                    ['title' => 'World Travel Awards', 'subtitle' => 'Leading Hotel Management Platform', 'year' => '2025, 2026'],
                    ['title' => 'TripAdvisor', 'subtitle' => 'Travelers\' Choice Best of the Best', 'year' => '2024, 2025, 2026'],
                    ['title' => 'Condé Nast Traveler', 'subtitle' => 'Readers\' Choice Awards — Top Hotels', 'year' => '2025, 2026'],
                    ['title' => 'Michelin Guide', 'subtitle' => 'Key Hotels — The Finest Accommodations', 'year' => '2026'],
                ],
            ],
            [
                'page' => 'about',
                'section' => 'partners',
                'order' => 0,
                'data' => ['Marriott', 'Taj Hotels', 'Oberoi Group', 'IHCL', 'Hyatt', 'Radisson Hotel Group', 'ITC Hotels', 'Accor'],
            ],
            [
                'page' => 'about',
                'section' => 'testimonials',
                'order' => 0,
                'data' => [
                    ['name' => 'Eleanor Whitfield', 'role' => 'CEO, Whitfield Enterprises', 'text' => 'Working with HotelMS has been transformative for our properties. Their platform\'s depth and their team\'s expertise are unmatched in the industry.', 'rating' => 5, 'image' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop'],
                    ['name' => 'Marcus Rivera', 'role' => 'Travel Director, Global Tours Inc.', 'text' => 'The quality of accommodations and the efficiency of the booking platform make HotelMS our preferred partner for corporate travel arrangements.', 'rating' => 5, 'image' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'],
                    ['name' => 'Dr. Anika Patel', 'role' => 'Luxury Travel Blogger', 'text' => 'I\'ve stayed at dozens of HotelMS properties worldwide and the consistency in quality and service is remarkable. Truly a world-class experience.', 'rating' => 5, 'image' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'],
                ],
            ],
            [
                'page' => 'about',
                'section' => 'gallery',
                'order' => 0,
                'data' => [
                    ['src' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop', 'alt' => 'Grand lobby with chandelier', 'span' => 'lg:col-span-2 lg:row-span-2'],
                    ['src' => 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=300&fit=crop', 'alt' => 'Luxury suite bedroom', 'span' => ''],
                    ['src' => 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&h=300&fit=crop', 'alt' => 'Infinity pool at sunset', 'span' => ''],
                    ['src' => 'https://images.unsplash.com/photo-1596178060671-7a80dc8053f3?w=400&h=300&fit=crop', 'alt' => 'Fine dining restaurant', 'span' => ''],
                    ['src' => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop', 'alt' => 'Spa treatment room', 'span' => ''],
                    ['src' => 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&h=300&fit=crop', 'alt' => 'Sunset view from suite', 'span' => ''],
                ],
            ],
            [
                'page' => 'about',
                'section' => 'faqs',
                'order' => 0,
                'data' => [
                    ['q' => 'What is the check-in and check-out time?', 'a' => 'Check-in is from 3:00 PM and check-out is until 11:00 AM. Early check-in and late check-out are available upon request subject to availability.'],
                    ['q' => 'What is the cancellation policy?', 'a' => 'Our cancellation policy varies by rate plan. Generally, free cancellation is available up to 48 hours before arrival. Please check your specific booking confirmation for details.'],
                    ['q' => 'Do you allow pets?', 'a' => 'Pet policies vary by property. Some hotels welcome pets with a nominal fee, while others may have restrictions. Please check the specific hotel\'s policy before booking.'],
                    ['q' => 'Is parking available?', 'a' => 'Most of our properties offer parking facilities. Many provide complimentary parking for guests, while some may charge a nominal fee. Valet parking is available at select properties.'],
                    ['q' => 'Do you offer airport transportation?', 'a' => 'Many of our hotels offer airport shuttle services. Please contact the hotel directly or check your booking confirmation for details on airport transportation options.'],
                    ['q' => 'Are meals included in the room rate?', 'a' => 'This depends on the rate plan you choose. Some rates include breakfast, while others are room-only. You can add meal plans during the booking process or directly with the hotel.'],
                    ['q' => 'Can I request a specific room or floor?', 'a' => 'We welcome room preference requests. While we cannot guarantee specific rooms or floors, we will do our best to accommodate your preferences based on availability at check-in.'],
                    ['q' => 'Is there a loyalty program?', 'a' => 'Yes! Our loyalty program rewards frequent guests with exclusive benefits including room upgrades, late check-out, and special rates. Sign up is free and you earn points on every stay.'],
                ],
            ],

            // ---- FAQ Page ----
            [
                'page' => 'faq',
                'section' => 'categories',
                'order' => 0,
                'data' => ['General', 'Bookings', 'Payments', 'Check-in/out', 'Cancellations', 'Hotels', 'Facilities'],
            ],
            [
                'page' => 'faq',
                'section' => 'items',
                'order' => 0,
                'data' => [
                    ['category' => 'General', 'q' => 'What is HotelMS?', 'a' => 'HotelMS is a luxury hotel booking platform that connects travelers with premium accommodations worldwide. We offer a curated selection of hotels, resorts, and luxury properties.'],
                    ['category' => 'General', 'q' => 'How do I create an account?', 'a' => 'Click the "Register" button on the top right corner of our website. Fill in your details, verify your email address, and you\'re ready to start booking.'],
                    ['category' => 'General', 'q' => 'Is my personal information secure?', 'a' => 'Absolutely. We use industry-standard SSL encryption to protect your data. We never share your personal information with third parties without your consent.'],
                    ['category' => 'General', 'q' => 'How do I contact customer support?', 'a' => 'You can reach our 24/7 customer support team via live chat, email at support@hotelms.com, or phone at +1-800-HOTELMS.'],
                    ['category' => 'Bookings', 'q' => 'How do I make a booking?', 'a' => 'Simply search for your desired destination, select your dates, choose from available hotels and room types, and complete the booking process. You\'ll receive a confirmation email immediately.'],
                    ['category' => 'Bookings', 'q' => 'Can I modify my booking?', 'a' => 'Yes, you can modify your booking through your account dashboard or by contacting our support team. Modifications are subject to availability and may incur charges depending on the rate plan.'],
                    ['category' => 'Bookings', 'q' => 'How do I know my booking is confirmed?', 'a' => 'You will receive a confirmation email with your booking details and a unique confirmation number. You can also view your bookings in your account dashboard.'],
                    ['category' => 'Bookings', 'q' => 'Can I book for someone else?', 'a' => 'Yes, you can make a booking on behalf of someone else. Simply enter their details as the primary guest during the booking process.'],
                    ['category' => 'Payments', 'q' => 'What payment methods do you accept?', 'a' => 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, PayPal, and bank transfers for advance bookings.'],
                    ['category' => 'Payments', 'q' => 'When will I be charged?', 'a' => 'Depending on the rate plan, you may be charged at the time of booking or at check-in. Some rates require a deposit, while others offer pay-at-hotel options.'],
                    ['category' => 'Payments', 'q' => 'Is it safe to enter my payment details?', 'a' => 'Yes, our payment system is PCI-DSS compliant and uses advanced encryption to protect your financial information. We never store full credit card details on our servers.'],
                    ['category' => 'Payments', 'q' => 'Do you offer refunds?', 'a' => 'Refund policies vary by rate plan and cancellation policy. Please review the cancellation terms before booking. Contact our support team for assistance with refunds.'],
                    ['category' => 'Check-in/out', 'q' => 'What time is check-in?', 'a' => 'Standard check-in time is 3:00 PM. Early check-in may be available upon request and subject to availability. Contact the hotel directly to arrange early check-in.'],
                    ['category' => 'Check-in/out', 'q' => 'What time is check-out?', 'a' => 'Standard check-out time is 11:00 AM. Late check-out can be arranged and may be complimentary for loyalty program members.'],
                    ['category' => 'Check-in/out', 'q' => 'What do I need for check-in?', 'a' => 'Please bring a valid government-issued photo ID and the credit card used for booking. International guests may need to provide their passport.'],
                    ['category' => 'Cancellations', 'q' => 'What is your cancellation policy?', 'a' => 'Cancellation policies vary by rate plan. Most standard rates offer free cancellation up to 48 hours before check-in. Non-refundable rates cannot be cancelled or modified.'],
                    ['category' => 'Cancellations', 'q' => 'How do I cancel a booking?', 'a' => 'You can cancel your booking through your account dashboard or by contacting our support team. Please note the cancellation policy for your specific rate plan.'],
                    ['category' => 'Cancellations', 'q' => 'Can I get a refund for a non-refundable booking?', 'a' => 'Non-refundable bookings are generally not eligible for refunds. However, we understand exceptional circumstances may arise. Please contact our support team for assistance.'],
                    ['category' => 'Hotels', 'q' => 'How are hotels selected?', 'a' => 'Every hotel on our platform undergoes a rigorous quality assessment. We evaluate location, amenities, service standards, cleanliness, and guest reviews before listing.'],
                    ['category' => 'Hotels', 'q' => 'Can I request specific amenities?', 'a' => 'Yes, you can filter hotels by amenities during your search. Many hotels offer additional amenities that can be requested at the time of booking.'],
                    ['category' => 'Facilities', 'q' => 'What facilities do your hotels offer?', 'a' => 'Our hotels offer a wide range of facilities including swimming pools, fitness centers, spas, restaurants, business centers, and more. Check individual hotel pages for specific amenities.'],
                    ['category' => 'Facilities', 'q' => 'Is Wi-Fi available?', 'a' => 'Yes, complimentary high-speed Wi-Fi is available at all our properties. Some hotels also offer premium bandwidth for business travelers.'],
                ],
            ],

            // ---- Facilities Page ----
            [
                'page' => 'facilities',
                'section' => 'items',
                'order' => 0,
                'data' => [
                    ['title' => 'Swimming Pool', 'description' => 'Dive into luxury at our temperature-controlled infinity pools. With dedicated lap lanes, children\'s pools, and poolside service, every swim is an experience.', 'features' => ['Temperature-controlled infinity pool', 'Dedicated lap lanes', 'Children\'s pool with water features', 'Poolside dining and bar service', 'Luxury cabanas for rent', 'Lifeguards on duty'], 'hours' => '6:00 AM - 10:00 PM', 'location' => 'Level 3, West Wing'],
                    ['title' => 'Spa & Wellness', 'description' => 'Rejuvenate your mind, body, and soul at our award-winning spa. From traditional massages to modern wellness therapies, our expert therapists ensure complete relaxation.', 'features' => ['8 treatment rooms including couples suite', 'Traditional and modern therapy menu', 'Steam room, sauna, and jacuzzi', 'Fully equipped fitness center', 'Yoga and meditation studio', 'Beauty salon and barber shop'], 'hours' => '8:00 AM - 9:00 PM', 'location' => 'Level 2, East Wing'],
                    ['title' => 'Restaurant & Dining', 'description' => 'Embark on a culinary journey at our multi-cuisine restaurants. Our award-winning chefs craft exquisite dishes using the finest locally sourced ingredients.', 'features' => ['Fine dining restaurant with panoramic views', 'Casual all-day dining cafe', 'Rooftop bar and lounge', 'Private dining rooms for events', '24-hour room service', 'Chef\'s table experience'], 'hours' => '24 Hours', 'location' => 'Level 1 & Rooftop'],
                    ['title' => 'Conference & Events', 'description' => 'Host memorable events in our versatile spaces. From intimate board meetings to grand weddings, our venues are designed to impress.', 'features' => ['Grand ballroom for 500 guests', '6 modular meeting rooms', 'State-of-the-art AV equipment', 'Dedicated event planning team', 'Catering services available', 'Outdoor garden venue'], 'hours' => '7:00 AM - 11:00 PM', 'location' => 'Level 4'],
                    ['title' => 'Fitness Center', 'description' => 'Stay active during your stay at our modern fitness center. Featuring top-of-the-line equipment and personalized training sessions.', 'features' => ['Cardio and strength equipment', 'Free weights and functional training', 'Personal trainers available', 'Group fitness classes', 'Yoga and Pilates studio', 'Steam room and lockers'], 'hours' => '24 Hours', 'location' => 'Level 2'],
                    ['title' => 'Business Center', 'description' => 'Stay productive with our comprehensive business services. From high-speed internet to private workstations, we have everything you need.', 'features' => ['High-speed fiber internet', 'Private workstations', 'Printing, scanning, and faxing', 'Video conferencing facilities', 'Secretarial services', 'Meeting rooms by the hour'], 'hours' => '6:00 AM - 11:00 PM', 'location' => 'Lobby Level'],
                    ['title' => 'Kids Club', 'description' => 'Creating magical memories for our youngest guests. Our supervised kids club offers a world of fun and learning.', 'features' => ['Supervised activities for ages 4-12', 'Indoor play area with toys and games', 'Outdoor playground', 'Arts and crafts sessions', 'Educational workshops', 'Kids\' dining menu'], 'hours' => '9:00 AM - 7:00 PM', 'location' => 'Level 1, Garden Wing'],
                    ['title' => 'Airport Transfer', 'description' => 'Begin your journey in comfort with our premium airport transfer service. Our fleet of luxury vehicles ensures a seamless arrival and departure experience.', 'features' => ['Premium sedan, SUV, and limousine fleet', 'Meet and greet service at arrivals', 'Real-time flight tracking', 'Complimentary Wi-Fi and refreshments', 'Child seats available on request', '24/7 booking and support'], 'hours' => '24 Hours', 'location' => 'All major airports'],
                    ['title' => 'Parking', 'description' => 'Convenient and secure parking options for all guests. From valet to self-parking, we ensure your vehicle is safe throughout your stay.', 'features' => ['Valet parking service', 'Self-parking available', 'EV charging stations', '24/7 security surveillance', 'Covered parking', 'VIP reserved parking'], 'hours' => '24 Hours', 'location' => 'Basement Levels 1-3'],
                    ['title' => 'Wi-Fi & Connectivity', 'description' => 'Stay connected with complimentary high-speed internet throughout the property. Our enterprise-grade network ensures seamless connectivity.', 'features' => ['Complimentary high-speed Wi-Fi', 'Enterprise-grade network security', 'Coverage throughout the property', 'Premium bandwidth for streaming', 'Business-grade in meeting rooms', 'Technical support available'], 'hours' => '24 Hours', 'location' => 'Throughout property'],
                    ['title' => 'Laundry & Dry Cleaning', 'description' => 'Professional laundry and dry cleaning services to keep you looking your best. Express service available for urgent requirements.', 'features' => ['Same-day dry cleaning', 'Laundry service', 'Express service (4 hours)', 'Garment pressing', 'Shoe shine service', 'Eco-friendly cleaning products'], 'hours' => '7:00 AM - 10:00 PM', 'location' => 'Level 1, Service Wing'],
                    ['title' => 'Concierge Services', 'description' => 'Our dedicated concierge team is available around the clock to fulfill your every need. From restaurant reservations to travel arrangements, we handle it all.', 'features' => ['24/7 concierge desk', 'Restaurant and show reservations', 'Tour and excursion bookings', 'Travel and transportation arrangements', 'Special occasion planning', 'Local recommendations and guides'], 'hours' => '24 Hours', 'location' => 'Lobby'],
                ],
            ],

            // ---- Experiences Page ----
            [
                'page' => 'experiences',
                'section' => 'items',
                'order' => 0,
                'data' => [
                    ['id' => 'fine-dining', 'title' => 'Fine Dining', 'tagline' => 'A Culinary Journey Like No Other', 'image' => 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop', 'features' => ['Michelin-starred dining experiences', 'Farm-to-table cuisine with local ingredients', 'Exclusive chef\'s table and wine pairing dinners', 'Cooking classes with master chefs', 'Rooftop dining under the stars', 'Private dining for special occasions']],
                    ['id' => 'wellness', 'title' => 'Wellness & Spa', 'tagline' => 'Rejuvenate Your Mind, Body & Soul', 'image' => 'https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=800&h=600&fit=crop', 'features' => ['Award-winning spa with holistic treatments', 'Yoga and meditation retreats', 'Personalized fitness programs', 'Ayurvedic wellness consultations', 'Thermal and hydrotherapy facilities', 'Beauty and rejuvenation therapies']],
                    ['id' => 'adventure', 'title' => 'Adventure & Tours', 'tagline' => 'Explore the Extraordinary', 'image' => 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop', 'features' => ['Guided nature hikes and treks', 'Scuba diving and water sports', 'Cultural heritage tours', 'Wildlife safaris and bird watching', 'Hot air balloon rides', 'Off-road adventures and jeep safaris']],
                    ['id' => 'weddings', 'title' => 'Weddings & Celebrations', 'tagline' => 'Your Dream Wedding Awaits', 'image' => 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop', 'features' => ['Breathtaking ceremony venues', 'Expert wedding planning team', 'Customized catering and menus', 'Floral design and decoration', 'Photography and videography', 'Honeymoon suite and packages']],
                    ['id' => 'meetings', 'title' => 'Meetings & Events', 'tagline' => 'Where Business Meets Luxury', 'image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop', 'features' => ['State-of-the-art meeting facilities', 'Professional event coordination', 'Advanced AV and conferencing tech', 'Customized catering and breaks', 'Team building activities', 'Corporate retreat packages']],
                    ['id' => 'cultural', 'title' => 'Cultural Immersion', 'tagline' => 'Discover Local Traditions', 'image' => 'https://images.unsplash.com/photo-1524666046640-3ebb4e3d1b0d?w=800&h=600&fit=crop', 'features' => ['Heritage walks and city tours', 'Local artisan workshops', 'Traditional music and dance performances', 'Culinary tours and cooking classes', 'Festival celebrations', 'Museum and gallery visits']],
                    ['id' => 'shopping', 'title' => 'Shopping Tours', 'tagline' => 'Indulge in Retail Therapy', 'image' => 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop', 'features' => ['Personal shopping assistance', 'Exclusive boutique access', 'Market and souk tours', 'Tax-free shopping guidance', 'Custom tailoring services', 'Souvenir and craft shopping']],
                    ['id' => 'retreats', 'title' => 'Wellness Retreats', 'tagline' => 'Escape, Recharge, Transform', 'image' => 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop', 'features' => ['Multi-day wellness programs', 'Detox and nutrition plans', 'Meditation and mindfulness sessions', 'Spa and healing therapies', 'Fitness and yoga retreats', 'Digital detox experiences']],
                ],
            ],

            // ---- Experiences Gallery ----
            [
                'page' => 'experiences',
                'section' => 'gallery',
                'order' => 0,
                'data' => [
                    ['src' => 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop', 'alt' => 'Fine dining setting'],
                    ['src' => 'https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=600&h=400&fit=crop', 'alt' => 'Spa treatment room'],
                    ['src' => 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop', 'alt' => 'Adventure activities'],
                    ['src' => 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop', 'alt' => 'Wedding decoration'],
                    ['src' => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop', 'alt' => 'Spa pool'],
                    ['src' => 'https://images.unsplash.com/photo-1524666046640-3ebb4e3d1b0d?w=600&h=400&fit=crop', 'alt' => 'Cultural performance'],
                ],
            ],

            // ---- Contact Page ----
            [
                'page' => 'contact',
                'section' => 'business_hours',
                'order' => 0,
                'data' => [
                    ['day' => 'Monday - Friday', 'hours' => '24 Hours'],
                    ['day' => 'Saturday', 'hours' => '24 Hours'],
                    ['day' => 'Sunday', 'hours' => '24 Hours'],
                    ['day' => 'Public Holidays', 'hours' => '24 Hours'],
                ],
            ],
            [
                'page' => 'contact',
                'section' => 'social_links',
                'order' => 0,
                'data' => [
                    ['name' => 'Facebook', 'url' => '#', 'icon' => 'facebook'],
                    ['name' => 'Twitter', 'url' => '#', 'icon' => 'twitter'],
                    ['name' => 'Instagram', 'url' => '#', 'icon' => 'instagram'],
                    ['name' => 'LinkedIn', 'url' => '#', 'icon' => 'linkedin'],
                    ['name' => 'YouTube', 'url' => '#', 'icon' => 'youtube'],
                ],
            ],
            [
                'page' => 'contact',
                'section' => 'faqs',
                'order' => 0,
                'data' => [
                    ['q' => 'What is the check-in and check-out time?', 'a' => 'Check-in is from 3:00 PM and check-out is until 11:00 AM. Early check-in and late check-out are available upon request.'],
                    ['q' => 'What is the cancellation policy?', 'a' => 'Our cancellation policy varies by rate plan. Generally, free cancellation is available up to 48 hours before arrival.'],
                    ['q' => 'How do I modify my booking?', 'a' => 'You can modify your booking through your account dashboard or by contacting our 24/7 support team.'],
                    ['q' => 'Do you offer group booking discounts?', 'a' => 'Yes, we offer special rates for group bookings of 10 or more rooms. Contact our group sales team for customized quotes.'],
                    ['q' => 'Is my payment information secure?', 'a' => 'Absolutely. We use industry-standard SSL encryption and are PCI-DSS compliant to ensure your payment information is secure.'],
                    ['q' => 'Can I book a room for someone else?', 'a' => 'Yes, you can make a booking on behalf of someone else. Simply provide their details as the primary guest during the booking process.'],
                    ['q' => 'How do I provide feedback about my stay?', 'a' => 'We value your feedback! You can leave a review on your booking page, contact our support team, or fill out our feedback form.'],
                    ['q' => 'What happens if I arrive after midnight?', 'a' => 'No problem! Our front desk is staffed 24/7. Your booking will be held for you regardless of your arrival time.'],
                ],
            ],

            // ---- Contact Bot Messages ----
            [
                'page' => 'contact',
                'section' => 'chat_bot',
                'order' => 0,
                'data' => [
                    ['from' => 'bot', 'text' => 'Welcome to HotelMS! How can we assist you today?'],
                    ['from' => 'bot', 'text' => 'You can ask me about bookings, hotels, or any other queries!'],
                ],
            ],

            // ---- Offers Page ----
            [
                'page' => 'offers',
                'section' => 'items',
                'order' => 0,
                'data' => [
                    ['id' => 1, 'type' => 'Early Bird Special', 'discount' => '25% OFF', 'code' => 'EARLY25', 'description' => 'Book your stay at least 30 days in advance and unlock exclusive savings. This offer includes complimentary breakfast daily, free high-speed Wi-Fi, and a welcome drink on arrival.', 'validity' => 'Valid until December 31, 2026', 'terms' => 'Minimum stay of 3 nights required. Cannot be combined with other offers. Subject to availability.', 'featured' => true],
                    ['id' => 2, 'type' => 'Weekend Getaway', 'discount' => '20% OFF', 'code' => 'WEEKEND20', 'description' => 'Escape the ordinary with our weekend special. Enjoy luxury accommodation with late check-out until 3 PM, complimentary dinner for two, and access to our exclusive lounge.', 'validity' => 'Every Friday to Sunday', 'terms' => 'Valid for Friday and Saturday night stays. Must include Saturday night. Subject to availability.', 'featured' => true],
                    ['id' => 3, 'type' => 'Business Traveler', 'discount' => '15% OFF', 'code' => 'BIZ15', 'description' => 'Designed for the modern professional. Includes complimentary breakfast, express laundry service, airport transfers, and access to our business center with dedicated workspace.', 'validity' => 'Year-round', 'terms' => 'Valid for Sunday to Thursday stays. Business ID may be required at check-in. Subject to availability.', 'featured' => false],
                    ['id' => 4, 'type' => 'Honeymoon Package', 'discount' => '30% OFF', 'code' => 'LOVE30', 'description' => 'Celebrate your love with our romantic honeymoon package. Includes suite upgrade, candlelight dinner, couples spa treatment, and a bottle of champagne on arrival.', 'validity' => 'Valid until December 31, 2026', 'terms' => 'Must provide proof of marriage (wedding date within 6 months). Advance booking required. Subject to availability.', 'featured' => true],
                    ['id' => 5, 'type' => 'Family Fun', 'discount' => 'FREE STAY', 'code' => 'FAMILY', 'description' => 'Kids stay and eat free! Book a family suite and enjoy complimentary meals for children under 12, access to kids club activities, and a special family welcome pack.', 'validity' => 'School holidays and weekends', 'terms' => 'Maximum 2 children per booking. Kids menu applies. Subject to availability.', 'featured' => false],
                    ['id' => 6, 'type' => 'Long Stay Special', 'discount' => '40% OFF', 'code' => 'LONGSTAY', 'description' => 'Planning an extended stay? Enjoy deep discounts on bookings of 7 nights or more. Includes weekly housekeeping, complimentary laundry service, and executive lounge access.', 'validity' => 'Year-round', 'terms' => 'Minimum 7 consecutive nights. Prepayment required. Non-refundable. Subject to availability.', 'featured' => false],
                ],
            ],

            // ---- Rooms Page ----
            [
                'page' => 'rooms',
                'section' => 'rate_plans',
                'order' => 0,
                'data' => [
                    ['name' => 'Bed & Breakfast', 'price' => '+$40/night', 'description' => 'Start your day with a delicious breakfast at our fine dining restaurant. Includes full breakfast buffet.', 'badge' => 'Popular'],
                    ['name' => 'Half Board', 'price' => '+$80/night', 'description' => 'Enjoy breakfast and dinner at any of our restaurants. Perfect for guests who want a worry-free dining experience.', 'badge' => null],
                    ['name' => 'Full Board', 'price' => '+$120/night', 'description' => 'All meals included - breakfast, lunch, and dinner. Unlimited access to our specialty restaurants.', 'badge' => 'Best Value'],
                    ['name' => 'All-Inclusive', 'price' => '+$200/night', 'description' => 'The ultimate package. All meals, premium beverages, mini-bar, spa access, and airport transfers included.', 'badge' => 'Premium'],
                    ['name' => 'Room Only', 'price' => 'Base Rate', 'description' => 'Flexible rate with no meals included. Dine at any of our restaurants and charge to your room.', 'badge' => null],
                    ['name' => 'Suite Romance', 'price' => '+$150/night', 'description' => 'Special package for couples. Includes champagne, rose petal turndown, and late check-out.', 'badge' => 'Romantic'],
                ],
            ],
            [
                'page' => 'rooms',
                'section' => 'faqs',
                'order' => 0,
                'data' => [
                    ['q' => 'What is the check-in / check-out time?', 'a' => 'Check-in is from 3:00 PM and check-out is until 11:00 AM. Early check-in and late check-out can be arranged subject to availability.'],
                    ['q' => 'Is breakfast included in the room price?', 'a' => 'Breakfast inclusion depends on the rate plan you choose. Our Bed & Breakfast and All-Inclusive rates include breakfast, while Room Only rates do not.'],
                    ['q' => 'Can I cancel or modify my reservation?', 'a' => 'Yes, you can cancel or modify your reservation based on the cancellation policy of your selected rate plan. Free cancellation is available up to 48 hours before check-in for most rates.'],
                    ['q' => 'What amenities are included in the room?', 'a' => 'All rooms include complimentary Wi-Fi, flat-screen TV, mini-bar, in-room safe, air conditioning, and luxury toiletries. Suite categories include additional amenities.'],
                    ['q' => 'Is there a resort fee?', 'a' => 'Some properties charge a resort fee that covers amenities like pool access, fitness center, and activities. This will be clearly indicated during the booking process.'],
                    ['q' => 'Do you allow early check-in?', 'a' => 'Early check-in is subject to availability. You can request early check-in during booking or by contacting the hotel directly. Additional charges may apply.'],
                    ['q' => 'Can I request a specific room number?', 'a' => 'While we cannot guarantee specific room numbers, we do our best to accommodate preferences. Please add your request during booking.'],
                    ['q' => 'Is there a loyalty program?', 'a' => 'Yes, our loyalty program rewards frequent guests with exclusive benefits including room upgrades, late check-out, and special rates.'],
                ],
            ],

            // ---- Destinations Page ----
            [
                'page' => 'destinations',
                'section' => 'regions',
                'order' => 0,
                'data' => ['All', 'Asia', 'Europe', 'Americas', 'Middle East', 'Africa'],
            ],
            [
                'page' => 'destinations',
                'section' => 'items',
                'order' => 0,
                'data' => [
                    ['city' => 'Paris', 'country' => 'France', 'region' => 'Europe', 'image' => 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop', 'hotels' => 3, 'startingPrice' => 450, 'popular' => true, 'description' => 'The City of Light beckons with its timeless elegance, world-class cuisine, and romantic ambiance.'],
                    ['city' => 'New York', 'country' => 'USA', 'region' => 'Americas', 'image' => 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop', 'hotels' => 5, 'startingPrice' => 550, 'popular' => true, 'description' => 'Experience the energy of the Big Apple with iconic landmarks, Broadway shows, and unparalleled shopping.'],
                    ['city' => 'Tokyo', 'country' => 'Japan', 'region' => 'Asia', 'image' => 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop', 'hotels' => 4, 'startingPrice' => 380, 'popular' => true, 'description' => 'Where ancient traditions meet cutting-edge technology in the world\'s most fascinating metropolis.'],
                    ['city' => 'Dubai', 'country' => 'UAE', 'region' => 'Middle East', 'image' => 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop', 'hotels' => 6, 'startingPrice' => 320, 'popular' => true, 'description' => 'A city of superlatives, from the world\'s tallest building to luxury shopping and desert adventures.'],
                    ['city' => 'Bali', 'country' => 'Indonesia', 'region' => 'Asia', 'image' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop', 'hotels' => 8, 'startingPrice' => 180, 'popular' => true, 'description' => 'Tropical paradise known for its stunning beaches, ancient temples, and vibrant spiritual culture.'],
                    ['city' => 'London', 'country' => 'UK', 'region' => 'Europe', 'image' => 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop', 'hotels' => 7, 'startingPrice' => 420, 'popular' => true, 'description' => 'Royal heritage, world-class museums, and a vibrant cultural scene await in this historic capital.'],
                    ['city' => 'Maldives', 'country' => 'Maldives', 'region' => 'Asia', 'image' => 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop', 'hotels' => 5, 'startingPrice' => 650, 'popular' => true, 'description' => 'Crystal-clear waters, overwater villas, and pristine beaches make this the ultimate tropical getaway.'],
                    ['city' => 'Barcelona', 'country' => 'Spain', 'region' => 'Europe', 'image' => 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&h=600&fit=crop', 'hotels' => 4, 'startingPrice' => 350, 'popular' => false, 'description' => 'Gaudí\'s masterpieces, Mediterranean beaches, and world-class dining in Spain\'s most vibrant city.'],
                    ['city' => 'Singapore', 'country' => 'Singapore', 'region' => 'Asia', 'image' => 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=600&fit=crop', 'hotels' => 5, 'startingPrice' => 300, 'popular' => false, 'description' => 'A futuristic city-state where diverse cultures blend seamlessly with stunning modern architecture.'],
                    ['city' => 'Cape Town', 'country' => 'South Africa', 'region' => 'Africa', 'image' => 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&h=600&fit=crop', 'hotels' => 3, 'startingPrice' => 280, 'popular' => false, 'description' => 'Stunning natural beauty where mountains meet the ocean, with rich cultural heritage and wildlife.'],
                    ['city' => 'Santorini', 'country' => 'Greece', 'region' => 'Europe', 'image' => 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop', 'hotels' => 2, 'startingPrice' => 480, 'popular' => false, 'description' => 'Iconic whitewashed buildings, breathtaking sunsets, and crystal-clear waters of the Aegean Sea.'],
                    ['city' => 'Kuala Lumpur', 'country' => 'Malaysia', 'region' => 'Asia', 'image' => 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&h=600&fit=crop', 'hotels' => 4, 'startingPrice' => 150, 'popular' => false, 'description' => 'A dynamic blend of Malay, Chinese, and Indian cultures beneath the iconic Petronas Towers.'],
                ],
            ],

            // ---- Blog Page ----
            [
                'page' => 'blog',
                'section' => 'categories',
                'order' => 0,
                'data' => ['Travel Tips', 'Local Attractions', 'Hotel News', 'Food & Dining', 'Events'],
            ],
            [
                'page' => 'blog',
                'section' => 'tags',
                'order' => 0,
                'data' => ['Luxury Travel', 'Fine Dining', 'City Guide', 'Wellness', 'Adventure', 'Culture', 'Family Travel', 'Business Travel', 'Solo Travel', 'Sustainable Travel'],
            ],
            [
                'page' => 'blog',
                'section' => 'posts',
                'order' => 0,
                'data' => [
                    ['id' => 1, 'title' => 'Hidden Gems: Exploring the City\'s Best Kept Secrets', 'excerpt' => 'Discover the local favorites that never make it into the guidebooks. From secret rooftop bars to underground art galleries, explore the city like a true local.', 'category' => 'Local Attractions', 'tags' => ['City Guide', 'Culture', 'Photography'], 'author' => 'Sofia Reyes', 'authorAvatar' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', 'date' => 'July 22, 2026', 'readTime' => '6 min read', 'featured' => true, 'image' => 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=500&fit=crop'],
                    ['id' => 2, 'title' => 'The Art of Afternoon Tea: A Tradition Reimagined', 'excerpt' => 'Experience the timeless elegance of afternoon tea with a modern twist. We explore the finest tea rooms and the innovative chefs reimagining this beloved tradition.', 'category' => 'Food & Dining', 'tags' => ['Fine Dining', 'Culture'], 'author' => 'James Chen', 'authorAvatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 'date' => 'July 18, 2026', 'readTime' => '5 min read', 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&h=500&fit=crop'],
                    ['id' => 3, 'title' => 'Sustainable Luxury: How Hotels Are Going Green', 'excerpt' => 'Luxury and sustainability can coexist. Learn how leading hotels are reducing their environmental footprint while enhancing the guest experience.', 'category' => 'Hotel News', 'tags' => ['Sustainable Travel', 'Luxury Travel'], 'author' => 'Aisha Patel', 'authorAvatar' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', 'date' => 'July 14, 2026', 'readTime' => '8 min read', 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop'],
                    ['id' => 4, 'title' => 'Wellness Travel: Top Destinations for 2026', 'excerpt' => 'From yoga retreats in Bali to spa getaways in the Swiss Alps, discover the best wellness destinations for rejuvenation and self-discovery.', 'category' => 'Travel Tips', 'tags' => ['Wellness', 'Adventure', 'Solo Travel'], 'author' => 'Sofia Reyes', 'authorAvatar' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', 'date' => 'July 10, 2026', 'readTime' => '7 min read', 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=500&fit=crop'],
                    ['id' => 5, 'title' => 'A Food Lover\'s Guide to Street Food Markets', 'excerpt' => 'Embark on a culinary adventure through the world\'s best street food markets. From Bangkok to Mexico City, taste the flavors that define a culture.', 'category' => 'Food & Dining', 'tags' => ['Fine Dining', 'Adventure', 'Culture'], 'author' => 'James Chen', 'authorAvatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 'date' => 'July 6, 2026', 'readTime' => '6 min read', 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=500&fit=crop'],
                    ['id' => 6, 'title' => 'Business Travel Hacks for the Modern Professional', 'excerpt' => 'Maximize productivity on the road with these essential business travel tips. From smart packing to efficient networking, travel smarter.', 'category' => 'Travel Tips', 'tags' => ['Business Travel', 'Solo Travel'], 'author' => 'Marcus Rivera', 'authorAvatar' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', 'date' => 'July 2, 2026', 'readTime' => '5 min read', 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=500&fit=crop'],
                    ['id' => 7, 'title' => 'Family Travel: Creating Memories That Last a Lifetime', 'excerpt' => 'Planning a family vacation? Discover kid-friendly hotels, activities, and tips for stress-free travel with children of all ages.', 'category' => 'Travel Tips', 'tags' => ['Family Travel', 'Adventure'], 'author' => 'Aisha Patel', 'authorAvatar' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', 'date' => 'June 28, 2026', 'readTime' => '7 min read', 'featured' => false, 'image' => 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&h=500&fit=crop'],
                ],
            ],
        ];

        foreach ($contents as $content) {
            Content::create($content);
        }
    }
}
