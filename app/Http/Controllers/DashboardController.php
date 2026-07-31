<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use App\Models\Hotel;
use App\Models\Payment;
use App\Models\Reservation;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $hotelId = session('hotel_id');
        $user = $request->user();

        if (!$hotelId) {
            if ($user->hasSlugRole('super-admin')) {
                $hotel = Hotel::where('is_active', true)->first();
            } else {
                $hotel = $user->hotels()->where('is_active', true)->first();
            }
            if ($hotel) {
                $hotelId = $hotel->id;
                $request->session()->put('hotel_id', $hotelId);
            } else {
                return Inertia::render('Dashboard', [
                    'stats' => [
                        'total_rooms' => 0,
                        'occupied_rooms' => 0,
                        'available_rooms' => 0,
                        'reserved_rooms' => 0,
                        'maintenance_rooms' => 0,
                        'cleaning_rooms' => 0,
                        'out_of_service_rooms' => 0,
                        'occupancy_rate' => 0,
                        'today_revenue' => 0,
                        'today_payments' => 0,
                        'total_guests' => 0,
                        'new_guests_today' => 0,
                    ],
                    'rooms' => [],
                    'todayArrivals' => [],
                    'todayDepartures' => [],
                    'recentReservations' => [],
                    'recentPayments' => [],
                    'hotel' => null,
                ]);
            }
        }

        $today = now()->toDateString();

        $totalRooms = Room::where('hotel_id', $hotelId)->count();
        $occupiedRooms = Room::where('hotel_id', $hotelId)->where('status', 'occupied')->count();
        $availableRooms = Room::where('hotel_id', $hotelId)->where('status', 'available')->count();
        $reservedRooms = Room::where('hotel_id', $hotelId)->where('status', 'reserved')->count();
        $maintenanceRooms = Room::where('hotel_id', $hotelId)->where('status', 'maintenance')->count();
        $cleaningRooms = Room::where('hotel_id', $hotelId)->where('status', 'cleaning')->count();
        $outOfServiceRooms = Room::where('hotel_id', $hotelId)->where('status', 'out-of-service')->count();

        $todayRevenue = Payment::where('hotel_id', $hotelId)
            ->where('status', 'completed')
            ->whereDate('created_at', $today)
            ->sum('amount');

        $todayPayments = Payment::where('hotel_id', $hotelId)
            ->whereDate('created_at', $today)
            ->count();

        $totalGuests = Guest::where('hotel_id', $hotelId)->count();
        $newGuestsToday = Guest::where('hotel_id', $hotelId)->whereDate('created_at', $today)->count();

        $todayArrivals = Reservation::where('hotel_id', $hotelId)
            ->where('check_in_date', $today)
            ->whereIn('status', ['confirmed', 'checked_in'])
            ->with('guest')
            ->get();

        $todayDepartures = Reservation::where('hotel_id', $hotelId)
            ->where('check_out_date', $today)
            ->whereIn('status', ['checked_in', 'checked_out'])
            ->with('guest')
            ->get();

        $recentReservations = Reservation::where('hotel_id', $hotelId)
            ->with('guest')
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($r) {
                return [
                    'id' => $r->id,
                    'reservation_number' => $r->reservation_number,
                    'status' => $r->status,
                    'check_in_date' => $r->check_in_date,
                    'check_out_date' => $r->check_out_date,
                    'total_amount' => (float) $r->total_amount,
                    'paid_amount' => (float) $r->paid_amount,
                    'rooms_count' => $r->rooms_count,
                    'adults' => $r->adults,
                    'created_at' => $r->created_at,
                    'guest' => $r->guest ? [
                        'first_name' => $r->guest->first_name,
                        'last_name' => $r->guest->last_name,
                        'email' => $r->guest->email,
                    ] : null,
                ];
            });

        $recentPayments = Payment::where('hotel_id', $hotelId)
            ->with('guest')
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($p) {
                return [
                    'id' => $p->id,
                    'payment_number' => $p->payment_number,
                    'method' => $p->method,
                    'amount' => (float) $p->amount,
                    'status' => $p->status,
                    'created_at' => $p->created_at,
                    'guest' => $p->guest ? [
                        'first_name' => $p->guest->first_name,
                        'last_name' => $p->guest->last_name,
                    ] : null,
                ];
            });

        $rooms = Room::where('hotel_id', $hotelId)
            ->with('roomType', 'building', 'floor')
            ->limit(60)
            ->get()
            ->map(function ($r) {
                return [
                    'id' => $r->id,
                    'room_number' => $r->room_number,
                    'status' => $r->status,
                    'is_active' => $r->is_active,
                    'room_type' => $r->roomType ? ['name' => $r->roomType->name] : null,
                    'building' => $r->building ? ['name' => $r->building->name] : null,
                    'floor' => $r->floor ? ['name' => $r->floor->name] : null,
                ];
            });

        $hotel = Hotel::find($hotelId);

        $occupancyRate = $totalRooms > 0
            ? round(($occupiedRooms / $totalRooms) * 100, 1)
            : 0;

        return Inertia::render('Dashboard', [
            'stats' => [
                'total_rooms' => $totalRooms,
                'occupied_rooms' => $occupiedRooms,
                'available_rooms' => $availableRooms,
                'reserved_rooms' => $reservedRooms,
                'maintenance_rooms' => $maintenanceRooms,
                'cleaning_rooms' => $cleaningRooms,
                'out_of_service_rooms' => $outOfServiceRooms,
                'occupancy_rate' => $occupancyRate,
                'today_revenue' => $todayRevenue,
                'today_payments' => $todayPayments,
                'total_guests' => $totalGuests,
                'new_guests_today' => $newGuestsToday,
            ],
            'rooms' => $rooms,
            'todayArrivals' => $todayArrivals,
            'todayDepartures' => $todayDepartures,
            'recentReservations' => $recentReservations,
            'recentPayments' => $recentPayments,
            'hotel' => $hotel,
        ]);
    }
}
