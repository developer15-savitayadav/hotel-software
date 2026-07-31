<?php

namespace App\Http\Controllers;

use App\Models\Content;
use App\Models\Coupon;
use App\Models\Guest;
use App\Models\Hotel;
use App\Models\Reservation;
use App\Models\ReservationGuest;
use App\Models\ReservationRoom;
use App\Models\Review;
use App\Models\Room;
use App\Models\RoomType;
use App\Models\Staff;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PublicController extends Controller
{
    public function home()
    {
        return Inertia::render('Home', [
            'hotels' => Hotel::with('images')->take(8)->get(),
            'content' => Content::getContent('home'),
        ]);
    }

    public function hotels()
    {
        return Inertia::render('Public/Hotels', [
            'hotels' => Hotel::with('images')->get(),
        ]);
    }

    public function hotelDetail(Hotel $hotel)
    {
        $hotel->load(['images', 'rooms.roomType']);

        $roomTypes = $hotel->rooms->groupBy('room_type_id')->map(function ($rooms) {
            $rt = $rooms->first()->roomType;
            if (!$rt) return null;
            $amenities = is_array($rt->amenities) ? $rt->amenities : [];
            return [
                'id' => $rt->id,
                'name' => $rt->name,
                'description' => $rt->description,
                'price' => (float) ($rt->base_price ?? 120),
                'capacity' => (int) ($rt->capacity ?? 2),
                'bed_types' => $rt->bed_type ? [$rt->bed_type] : ['King'],
                'size_sqft' => (float) ($rt->room_size ?? 350),
                'amenities' => $amenities,
                'features' => $amenities,
                'available' => $rooms->where('is_active', true)->count(),
            ];
        })->filter()->values();

        $images = $hotel->images->map(fn($i) => $i->path)->values()->toArray();

        $related = Hotel::where('id', '!=', $hotel->id)
            ->with('images')
            ->take(3)
            ->get()
            ->map(fn($h) => [
                'id' => $h->id,
                'name' => $h->name,
                'rating' => 4.7,
                'location' => $h->city . ', ' . $h->state,
                'starting_price' => rand(200, 600),
                'images' => $h->images->take(1)->pluck('path')->toArray(),
            ]);

        return Inertia::render('Public/HotelDetail', [
            'hotel' => [
                'id' => $hotel->id,
                'name' => $hotel->name,
                'location' => trim($hotel->address_line_1 . ', ' . $hotel->city . ', ' . $hotel->state, ', '),
                'rating' => 4.8,
                'review_count' => 0,
                'starting_price' => $roomTypes->min('price') ?? 299,
                'description' => $hotel->description ?: 'Experience luxury at our premium hotel.',
                'check_in' => '3:00 PM',
                'check_out' => '12:00 PM',
                'pool_hours' => '6:00 AM - 10:00 PM',
                'wifi' => 'Complimentary',
                'parking' => 'Valet Available',
                'amenities' => ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant', 'Bar', 'Parking', 'Room Service'],
                'images' => $images ?: [
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=700&fit=crop',
                    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&h=700&fit=crop',
                    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=700&fit=crop',
                ],
                'rooms' => $roomTypes,
            ],
            'relatedHotels' => $related,
        ]);
    }

    public function rooms()
    {
        $roomTypes = RoomType::with(['rooms' => function ($q) {
            $q->where('is_active', true);
        }])->get();

        return Inertia::render('Public/Rooms', [
            'roomTypes' => $roomTypes->map(fn($rt) => $this->mapRoomType($rt)),
            'amenities' => ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Safe', 'Room Service', 'Work Desk', 'Tea/Coffee Maker'],
            'content' => Content::getContent('rooms'),
        ]);
    }

    public function destinations()
    {
        return Inertia::render('Public/Destinations', [
            'content' => Content::getContent('destinations'),
        ]);
    }

    public function facilities()
    {
        return Inertia::render('Public/Facilities', [
            'content' => Content::getContent('facilities'),
        ]);
    }

    public function experiences()
    {
        return Inertia::render('Public/Experiences', [
            'content' => Content::getContent('experiences'),
        ]);
    }

    public function offers()
    {
        $coupons = Coupon::where('is_active', true)
            ->where(function ($q) {
                $q->whereNull('expires_at')->orWhere('expires_at', '>=', now());
            })->get();

        return Inertia::render('Public/Offers', [
            'coupons' => $coupons,
            'content' => Content::getContent('offers'),
        ]);
    }

    public function about()
    {
        return Inertia::render('Public/About', [
            'stats' => [
                'years' => 25,
                'guestsServed' => 50000,
                'rooms' => Room::count() > 0 ? Room::count() : 120,
                'staff' => Staff::count() > 0 ? Staff::count() : 45,
            ],
            'content' => Content::getContent('about'),
        ]);
    }

    public function blog()
    {
        return Inertia::render('Public/Blog', [
            'content' => Content::getContent('blog'),
        ]);
    }

    public function blogDetail($slug)
    {
        return Inertia::render('Public/BlogDetail', [
            'slug' => $slug,
            'content' => Content::getContent('blog_detail'),
        ]);
    }

    public function contact()
    {
        return Inertia::render('Public/Contact', [
            'content' => Content::getContent('contact'),
        ]);
    }

    public function faq()
    {
        return Inertia::render('Public/FAQ', [
            'content' => Content::getContent('faq'),
        ]);
    }

    public function privacyPolicy()
    {
        return Inertia::render('Public/PrivacyPolicy');
    }

    public function termsConditions()
    {
        return Inertia::render('Public/TermsConditions');
    }

    public function searchRooms(Request $request)
    {
        $validated = $request->validate([
            'check_in' => 'required|date|after:today',
            'check_out' => 'required|date|after:check_in',
            'adults' => 'integer|min:1|max:10',
            'children' => 'integer|min:0|max:10',
            'room_type_id' => 'nullable|exists:room_types,id',
        ]);

        $roomTypes = RoomType::with(['rooms' => function ($q) {
            $q->where('is_active', true);
        }])->when($validated['room_type_id'] ?? null, fn($q, $id) => $q->where('id', $id))
            ->get()
            ->map(fn($rt) => $this->mapRoomType($rt));

        return Inertia::render('Public/SearchResults', [
            'roomTypes' => $roomTypes,
            'filters' => $validated,
        ]);
    }

    public function bookingForm(Request $request)
    {
        $validated = $request->validate([
            'room_type_id' => 'nullable|exists:room_types,id',
            'check_in' => 'nullable|date',
            'check_out' => 'nullable|date|after:check_in',
            'adults' => 'nullable|integer|min:1',
            'children' => 'nullable|integer|min:0',
        ]);

        if (!$validated['room_type_id']) {
            return redirect()->route('public.hotels')->with('info', 'Please select a hotel and room type to book.');
        }

        $roomType = RoomType::with('rooms')->findOrFail($validated['room_type_id']);
        $validated['hotel_id'] = $roomType->hotel_id;

        $reservation = null;
        if ($reservationId = session('just_created_reservation_id')) {
            $res = Reservation::with(['reservationRooms.roomType', 'guest'])->find($reservationId);
            $request->session()->forget('just_created_reservation_id');
            if ($res) {
                $reservation = [
                    'reservation_number' => $res->reservation_number,
                    'check_in_date' => $res->check_in_date,
                    'check_out_date' => $res->check_out_date,
                    'adults' => $res->adults,
                    'children' => $res->children,
                    'total_amount' => (float) $res->total_amount,
                    'status' => $res->status,
                ];
            }
        }

        return Inertia::render('Public/BookingForm', [
            'roomType' => $this->mapRoomType($roomType),
            'filters' => $validated,
            'hotelId' => $roomType->hotel_id,
            'reservation' => $reservation,
        ]);
    }

public function storeBooking(Request $request)
{
    $validated = $request->validate([
        'full_name' => 'required|string|max:255',
        'email' => 'required|email|max:255',
        'phone' => 'required|string|max:20',
        'address' => 'required|string|max:500',
        'room_type_id' => 'required|exists:room_types,id',
        'check_in' => 'required|date',
        'check_out' => 'required|date|after:check_in',
        'adults' => 'required|integer|min:1|max:20',
        'children' => 'nullable|integer|min:0|max:20',
        'special_requests' => 'nullable|string',
        'payment_method' => 'required|string|in:credit_card,bank_transfer,pay_at_hotel',
        'services' => 'nullable|array',
        'services.*' => 'string',
        'billing_address' => 'nullable|string',
        'card_number' => 'nullable|string',
        'card_name' => 'nullable|string',
        'card_expiry' => 'nullable|string',
        'card_cvv' => 'nullable|string',
        'accept_terms' => 'nullable|boolean',
    ]);

    $roomType = RoomType::findOrFail($validated['room_type_id']);

    // Use hotel_id from request if available, otherwise from room_type
    $hotelId = $request->hotel_id ?? $roomType->hotel_id;

    if (!$hotelId) {
        \Log::error('Hotel ID not found for room type', [
            'room_type_id' => $validated['room_type_id'],
            'room_type_name' => $roomType->name
        ]);
        return back()->with('error', 'Hotel information is missing. Please contact support.')->withInput();
    }

    $nameParts = explode(' ', trim($validated['full_name']), 2);
    $firstName = $nameParts[0];
    $lastName = $nameParts[1] ?? '';

    $guest = Guest::firstOrCreate(
        ['email' => $validated['email']],
        [
            'hotel_id' => $hotelId,
            'first_name' => $firstName,
            'last_name' => $lastName,
            'phone' => $validated['phone'],
            'address' => $validated['address'],
        ]
    );

    if ($guest->is_blacklisted) {
        return back()->withErrors(['email' => 'This guest is blacklisted.'])->withInput();
    }

    $nights = \Carbon\Carbon::parse($validated['check_in'])->diffInDays($validated['check_out']);
    if ($nights < 1) $nights = 1;

    $baseRate = (float) ($roomType->base_price ?? $roomType->base_rate ?? 250);
    $totalAmount = $baseRate * $nights;

    $servicesNote = '';
    if (!empty($validated['services'])) {
        $servicesNote = 'Additional services: ' . implode(', ', $validated['services']);
    }
    $specialRequests = trim(($validated['special_requests'] ?? '') . "\n" . $servicesNote);

    try {
        $reservation = DB::transaction(function () use ($hotelId, $guest, $validated, $roomType, $totalAmount, $nights, $specialRequests, $baseRate) {
            $reservationNumber = 'RES-' . date('Ymd') . '-' . strtoupper(Str::random(6));

            // 1. Create Reservation
            $reservation = Reservation::create([
                'hotel_id' => $hotelId,
                'reservation_number' => $reservationNumber,
                'guest_id' => $guest->id,
                'booking_source' => 'website',
                'status' => 'confirmed',
                'check_in_date' => $validated['check_in'],
                'check_out_date' => $validated['check_out'],
                'adults' => $validated['adults'],
                'children' => $validated['children'] ?? 0,
                'rooms_count' => 1,
                'total_amount' => $totalAmount,
                'special_requests' => $specialRequests ?: null,
                'created_by' => auth()->id(),
            ]);

            // 2. Create Reservation Room
            ReservationRoom::create([
                'hotel_id' => $hotelId, // ✅ Add this
                'reservation_id' => $reservation->id,
                'room_type_id' => $roomType->id,
                'rate_per_night' => $baseRate,
                'nights' => $nights,
                'subtotal' => $totalAmount,
                'status' => 'confirmed',
            ]);

            // 3. Create Reservation Guest
            ReservationGuest::create([
                'hotel_id' => $hotelId, // ✅ Add this
                'reservation_id' => $reservation->id,
                'guest_id' => $guest->id,
                'role' => 'primary',
            ]);

            return $reservation;
        });

        // ✅ Store in session and redirect
        session(['just_created_reservation_id' => $reservation->id]);

        return redirect()->route('public.booking-form', [
            'room_type_id' => $validated['room_type_id'],
            'check_in' => $validated['check_in'],
            'check_out' => $validated['check_out'],
            'adults' => $validated['adults'],
            'children' => $validated['children'] ?? 0,
        ])->with('success', '✅ Booking confirmed! Your reservation number is ' . $reservation->reservation_number);

    } catch (\Exception $e) {
        \Log::error('Public storeBooking failed: ' . $e->getMessage(), [
            'trace' => $e->getTraceAsString(),
            'input' => $request->except(['card_number', 'card_cvv']),
        ]);

        return back()
            ->with('error', '❌ Failed to create booking: ' . $e->getMessage())
            ->withInput();
    }
}

    public function guestDashboard()
    {
        $user = auth()->user();

        $guest = Guest::where('email', $user->email)->first();

        $reservations = Reservation::where(function ($q) use ($user, $guest) {
            if ($guest) {
                $q->where('guest_id', $guest->id);
            }
            $q->orWhere('created_by', $user->id);
        })
            ->with(['reservationRooms.roomType', 'guest', 'payments'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($r) {
                $firstRoom = $r->reservationRooms->first();
                $room = null;
                if ($firstRoom) {
                    $room = [
                        'room_number' => $firstRoom->room?->room_number,
                        'roomType' => $firstRoom->roomType ? $firstRoom->roomType->toArray() : ($firstRoom->room?->roomType?->toArray()),
                    ];
                }
                return [
                    'id' => $r->id,
                    'reservation_number' => $r->reservation_number,
                    'status' => $r->status,
                    'check_in_date' => $r->check_in_date,
                    'check_out_date' => $r->check_out_date,
                    'total_amount' => (float) $r->total_amount,
                    'paid_amount' => (float) $r->paid_amount,
                    'balance' => round(max(0, (float) $r->total_amount - (float) $r->paid_amount), 2),
                    'adults' => $r->adults,
                    'children' => $r->children,
                    'room' => $room,
                    'guest' => $r->guest ? $r->guest->toArray() : null,
                    'created_at' => $r->created_at,
                ];
            });

        $displayGuest = $guest ?: (object) [
            'first_name' => $user->name,
            'last_name' => '',
        ];

        return Inertia::render('Guest/Dashboard', [
            'reservations' => $reservations,
            'guest' => $displayGuest,
        ]);
    }

    public function bookingHistory()
    {
        $user = auth()->user();
        $guest = Guest::where('email', $user->email)->first();

        $reservations = Reservation::where(function ($q) use ($user, $guest) {
                if ($guest) {
                    $q->where('guest_id', $guest->id);
                }
                $q->orWhere('created_by', $user->id);
            })
            ->with(['reservationRooms.roomType', 'ratePlan'])
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Guest/BookingHistory', [
            'reservations' => $reservations,
        ]);
    }

    public function wishlist()
    {
        return Inertia::render('Guest/Wishlist');
    }

    public function checkout()
    {
        return Inertia::render('Guest/Checkout');
    }

    public function bookingConfirmation()
    {
        return Inertia::render('Guest/BookingConfirmation');
    }

    public function onlineCheckIn(Reservation $reservation)
    {
        return Inertia::render('Guest/OnlineCheckIn', [
            'reservation' => $reservation->load(['guest', 'reservationRooms.roomType']),
        ]);
    }

    public function onlineCheckOut(Reservation $reservation)
    {
        return Inertia::render('Guest/OnlineCheckOut', [
            'reservation' => $reservation->load(['guest', 'reservationRooms.roomType', 'invoices', 'payments']),
        ]);
    }

    public function paymentSuccess()
    {
        return Inertia::render('Guest/PaymentSuccess');
    }

    public function paymentFailed()
    {
        return Inertia::render('Guest/PaymentFailed');
    }

    public function guestInvoice(Reservation $reservation)
    {
        return Inertia::render('Guest/BookingConfirmation', [
            'booking' => $reservation->load(['guest', 'reservationRooms.roomType', 'hotel']),
        ]);
    }

    public function submitCheckIn(Request $request, Reservation $reservation)
    {
        $request->validate([
            'signature' => 'required|string',
        ]);

        $reservation->update([
            'actual_check_in' => now(),
            'status' => 'checked-in',
        ]);

        return redirect()->back()->with('success', 'Check-in completed successfully.');
    }

    public function submitCheckOut(Request $request, Reservation $reservation)
    {
        $reservation->update([
            'actual_check_out' => now(),
            'status' => 'checked-out',
        ]);

        return redirect()->back()->with('success', 'Check-out completed successfully.');
    }

    public function cancelBooking(Request $request, Reservation $reservation)
    {
        $user = auth()->user();
        $guest = Guest::where('email', $user->email)->first();

        $isOwner = $guest && $reservation->guest_id === $guest->id;
        $isOwner = $isOwner || $reservation->created_by === $user->id;

        if (!$isOwner) {
            abort(403, 'You can only cancel your own bookings.');
        }

        if (!in_array($reservation->status, ['pending', 'confirmed'])) {
            return redirect()->back()->with('error', 'This booking cannot be cancelled.');
        }

        $reservation->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Booking cancelled successfully.');
    }

    private function mapRoomType($rt): array
    {
        static $roomImages = [
            'Standard Room' => 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=500&fit=crop',
            'Deluxe Room' => 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop',
            'Premium Suite' => 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop',
            'Royal Suite' => 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=500&fit=crop',
            'Family Room' => 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=500&fit=crop',
        ];
        $fallbackImage = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop';

        $amenities = is_array($rt->amenities) ? $rt->amenities : [];
        $baseName = preg_replace('/\s*\d+$/', '', $rt->name);

        return [
            'id' => $rt->id,
            'name' => $rt->name,
            'price' => (float) ($rt->base_price ?? 120),
            'size' => $rt->room_size ? ((int) $rt->room_size) . ' ft²' : '300 ft²',
            'capacity' => (int) ($rt->capacity ?? 2),
            'image' => $roomImages[$baseName] ?? $fallbackImage,
            'images' => [$roomImages[$baseName] ?? $fallbackImage],
            'features' => $amenities,
            'description' => $rt->description ?? 'Experience unparalleled comfort and elegance.',
            'amenities' => $amenities,
            'available_rooms' => $rt->relationLoaded('rooms') ? $rt->rooms->where('is_active', true)->count() : 0,
        ];
    }
}
