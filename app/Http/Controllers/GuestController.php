<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GuestController extends Controller
{
    public function index(Request $request)
    {
        $guests = Guest::where('hotel_id', session('hotel_id'))
            ->when($request->search, fn ($q, $s) => $q->where(function ($q) use ($s) {
                $q->where('first_name', 'like', "%{$s}%")
                    ->orWhere('last_name', 'like', "%{$s}%")
                    ->orWhere('email', 'like', "%{$s}%")
                    ->orWhere('phone', 'like', "%{$s}%");
            }))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Guests/Index', [
            'guests' => $guests,
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Guests/Create');
    }

    public function store(Request $request)
    {
        $hotelId = session('hotel_id');

        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255|unique:guests,email,null,id,hotel_id,' . $hotelId,
            'phone' => 'nullable|string|max:50|unique:guests,phone,null,id,hotel_id,' . $hotelId,
            'alternative_phone' => 'nullable|string|max:50',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|string|max:20',
            'nationality' => 'nullable|string|max:100',
            'company_name' => 'nullable|string|max:255',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'country' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:20',
            'id_type' => 'nullable|string|max:50',
            'id_number' => 'nullable|string|max:100',
            'notes' => 'nullable|string',
        ]);

        $validated['hotel_id'] = $hotelId;
        Guest::create($validated);

        return redirect()->route('guests.index')->with('success', 'Guest created.');
    }

    public function show(Guest $guest)
    {
        $guest->load(['reservations', 'guestStays.room', 'folios', 'reviews']);

        return Inertia::render('Guests/Show', ['guest' => $guest]);
    }

    public function edit(Guest $guest)
    {
        return Inertia::render('Guests/Edit', ['guest' => $guest]);
    }

    public function update(Request $request, Guest $guest)
    {
        $hotelId = session('hotel_id');

        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255|unique:guests,email,' . $guest->id . ',id,hotel_id,' . $hotelId,
            'phone' => 'nullable|string|max:50|unique:guests,phone,' . $guest->id . ',id,hotel_id,' . $hotelId,
            'alternative_phone' => 'nullable|string|max:50',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|string|max:20',
            'nationality' => 'nullable|string|max:100',
            'company_name' => 'nullable|string|max:255',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'country' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:20',
            'id_type' => 'nullable|string|max:50',
            'id_number' => 'nullable|string|max:100',
            'notes' => 'nullable|string',
        ]);

        $guest->update($validated);

        return redirect()->route('guests.index')->with('success', 'Guest updated.');
    }

    public function destroy(Guest $guest)
    {
        $activeReservations = Reservation::where('guest_id', $guest->id)
            ->whereIn('status', ['pending', 'confirmed', 'checked-in'])
            ->count();

        if ($activeReservations > 0) {
            return back()->with('error', 'Cannot delete guest with active reservations.');
        }

        $guest->delete();

        return redirect()->route('guests.index')->with('success', 'Guest deleted.');
    }

    public function toggleBlacklist(Guest $guest)
    {
        $guest->update(['is_blacklisted' => !$guest->is_blacklisted]);

        return redirect()->back()->with('success', 'Guest blacklist status updated.');
    }

    public function toggleVip(Guest $guest)
    {
        $guest->update(['is_vip' => !$guest->is_vip]);

        return redirect()->back()->with('success', 'Guest VIP status updated.');
    }
}
