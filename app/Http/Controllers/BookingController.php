<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use App\Models\RatePlan;
use App\Models\Reservation;
use App\Models\ReservationGuest;
use App\Models\ReservationRoom;
use App\Models\RoomType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $bookings = Reservation::with('guest', 'reservationRooms.roomType', 'ratePlan')
            ->where('hotel_id', session('hotel_id'))
            ->when($request->status && $request->status !== 'all', fn ($q, $s) => $q->where('status', $s))
            ->when($request->search, fn ($q, $s) => $q->where(function ($q) use ($s) {
                $q->whereHas('guest', fn ($q) => $q->where('first_name', 'like', "%{$s}%")->orWhere('last_name', 'like', "%{$s}%"))
                  ->orWhere('reservation_number', 'like', "%{$s}%");
            }))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Bookings/Index', [
            'bookings' => $bookings,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Bookings/Create', [
            'guests' => Guest::where('hotel_id', session('hotel_id'))->where('is_blacklisted', false)->get(),
            'roomTypes' => RoomType::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'ratePlans' => RatePlan::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'guest_id' => 'required|exists:guests,id',
            'rate_plan_id' => 'nullable|exists:rate_plans,id',
            'booking_source' => 'nullable|string|in:direct,website,phone,email,ota,walk-in,other',
            'check_in_date' => 'required|date|after_or_equal:today',
            'check_out_date' => 'required|date|after:check_in_date',
            'adults' => 'required|integer|min:1|max:20',
            'children' => 'nullable|integer|min:0',
            'rooms' => 'required|array|min:1',
            'rooms.*.room_type_id' => 'required|exists:room_types,id',
            'rooms.*.rate_per_night' => 'required|numeric|min:0',
            'special_requests' => 'nullable|string',
            'internal_notes' => 'nullable|string',
        ]);

        $hotelId = session('hotel_id');

        $guest = Guest::findOrFail($validated['guest_id']);
        if ($guest->is_blacklisted) {
            return back()->withErrors(['guest_id' => 'Cannot create a booking for a blacklisted guest.'])->withInput();
        }

        $nights = \Carbon\Carbon::parse($validated['check_in_date'])->diffInDays($validated['check_out_date']);
        if ($nights < 1) $nights = 1;

        $totalAmount = 0;
        foreach ($validated['rooms'] as $room) {
            $totalAmount += $room['rate_per_night'] * $nights;
        }

        try {
            $reservation = DB::transaction(function () use ($hotelId, $validated, $totalAmount, $nights) {
                $reservationNumber = 'RES-' . date('Ymd') . '-' . strtoupper(Str::random(6));

                $reservation = Reservation::create([
                    'hotel_id' => $hotelId,
                    'reservation_number' => $reservationNumber,
                    'guest_id' => $validated['guest_id'],
                    'rate_plan_id' => $validated['rate_plan_id'] ?? null,
                    'booking_source' => $validated['booking_source'] ?? 'direct',
                    'status' => 'confirmed',
                    'check_in_date' => $validated['check_in_date'],
                    'check_out_date' => $validated['check_out_date'],
                    'adults' => $validated['adults'],
                    'children' => $validated['children'] ?? 0,
                    'rooms_count' => count($validated['rooms']),
                    'total_amount' => $totalAmount,
                    'special_requests' => $validated['special_requests'] ?? null,
                    'internal_notes' => $validated['internal_notes'] ?? null,
                    'created_by' => auth()->id(),
                ]);

                foreach ($validated['rooms'] as $roomData) {
                    ReservationRoom::create([
                        'reservation_id' => $reservation->id,
                        'room_type_id' => $roomData['room_type_id'],
                        'rate_per_night' => $roomData['rate_per_night'],
                        'nights' => $nights,
                        'subtotal' => $roomData['rate_per_night'] * $nights,
                        'status' => 'confirmed',
                    ]);
                }

                ReservationGuest::create([
                    'reservation_id' => $reservation->id,
                    'guest_id' => $validated['guest_id'],
                    'role' => 'primary',
                ]);

                return $reservation;
            });

            return redirect()->route('bookings.show', $reservation)->with('success', 'Booking created.');
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('BookingController store failed: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString(),
            ]);
            return back()->with('error', 'Failed to create booking. Please try again.')->withInput();
        }
    }

    public function show(Reservation $booking)
    {
        $booking->load(['guest', 'reservationRooms.roomType', 'reservationGuests.guest', 'ratePlan', 'createdBy']);

        return Inertia::render('Bookings/Show', ['booking' => $booking]);
    }

    public function edit(Reservation $booking)
    {
        return Inertia::render('Bookings/Edit', [
            'booking' => $booking->load('reservationRooms.roomType'),
            'guests' => Guest::where('hotel_id', session('hotel_id'))->where('is_blacklisted', false)->get(),
            'roomTypes' => RoomType::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'ratePlans' => RatePlan::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function update(Request $request, Reservation $booking)
    {
        $validated = $request->validate([
            'check_in_date' => 'required|date',
            'check_out_date' => 'required|date|after:check_in_date',
            'adults' => 'required|integer|min:1',
            'children' => 'nullable|integer|min:0',
            'special_requests' => 'nullable|string',
            'internal_notes' => 'nullable|string',
            'status' => 'nullable|string|in:pending,confirmed,checked-in,checked-out,cancelled,no-show',
        ]);

        $booking->update($validated);

        return redirect()->route('bookings.show', $booking)->with('success', 'Booking updated.');
    }

    public function cancel(Request $request, Reservation $booking)
    {
        if (!in_array($booking->status, ['pending', 'confirmed'])) {
            return back()->with('error', 'This booking cannot be cancelled in its current status.');
        }

        $request->validate(['cancellation_reason' => 'required|string']);

        $booking->update([
            'status' => 'cancelled',
            'cancellation_reason' => $request->cancellation_reason,
            'cancelled_at' => now(),
            'cancelled_by' => auth()->id(),
        ]);

        return redirect()->route('bookings.show', $booking)->with('success', 'Booking cancelled.');
    }

    public function calendar()
    {
        $bookings = Reservation::with('guest', 'reservationRooms.roomType')
            ->where('hotel_id', session('hotel_id'))
            ->whereNotIn('status', ['cancelled'])
            ->get();

        return Inertia::render('Bookings/Calendar', ['bookings' => $bookings]);
    }
}
