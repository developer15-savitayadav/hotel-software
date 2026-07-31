<?php

namespace App\Http\Controllers;

use App\Models\BanquetHall;
use App\Models\EventBooking;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BanquetController extends Controller
{
    public function halls()
    {
        $halls = BanquetHall::where('hotel_id', session('hotel_id'))->latest()->get();

        return Inertia::render('Banquet/Halls', [
            'halls' => $halls,
        ]);
    }

    public function storeHall(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'capacity' => 'required|integer|min:1',
            'price_per_hour' => 'required|numeric|min:0',
            'description' => 'nullable|string',
        ]);

        $validated['hotel_id'] = session('hotel_id');

        BanquetHall::create($validated);

        return back();
    }

    public function updateHall(Request $request, BanquetHall $hall)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'capacity' => 'required|integer|min:1',
            'price_per_hour' => 'required|numeric|min:0',
            'description' => 'nullable|string',
        ]);

        $hall->update($validated);

        return back();
    }

    public function destroyHall(BanquetHall $hall)
    {
        $hall->delete();

        return back();
    }

    public function bookings()
    {
        $query = EventBooking::with('hall')->where('hotel_id', session('hotel_id'));

        if (request('status')) {
            $query->where('status', request('status'));
        }

        if (request('date')) {
            $query->whereDate('start_date', request('date'));
        }

        $bookings = $query->latest()->get();

        return Inertia::render('Banquet/Bookings', [
            'bookings' => $bookings,
        ]);
    }

    public function createBooking()
    {
        $halls = BanquetHall::where('hotel_id', session('hotel_id'))->where('is_active', true)->get();

        return Inertia::render('Banquet/CreateBooking', [
            'halls' => $halls,
        ]);
    }

    public function storeBooking(Request $request)
    {
        $validated = $request->validate([
            'banquet_hall_id' => 'required|exists:banquet_halls,id',
            'event_name' => 'required|string|max:255',
            'event_type' => 'required|string|max:255',
            'contact_name' => 'required|string|max:255',
            'contact_email' => 'required|email|max:255',
            'contact_phone' => 'nullable|string|max:50',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'start_time' => 'required|string',
            'end_time' => 'required|string',
            'guests_count' => 'required|integer|min:1',
            'total_amount' => 'required|numeric|min:0',
            'deposit_amount' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $validated['hotel_id'] = session('hotel_id');
        $validated['status'] = 'pending';

        EventBooking::create($validated);

        return redirect()->route('banquet.bookings');
    }

    public function showBooking(EventBooking $booking)
    {
        $booking->load('hall');

        return Inertia::render('Banquet/ShowBooking', [
            'booking' => $booking,
        ]);
    }

    public function updateBookingStatus(Request $request, EventBooking $booking)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:pending,confirmed,cancelled,completed',
        ]);

        $booking->update($validated);

        return back();
    }

    public function addPayment(Request $request, EventBooking $booking)
    {
        $validated = $request->validate([
            'deposit_amount' => 'required|numeric|min:0',
        ]);

        $newTotal = $booking->deposit_amount + $validated['deposit_amount'];

        $updateData = ['deposit_amount' => $newTotal];

        if ($newTotal >= $booking->total_amount) {
            $updateData['status'] = 'confirmed';
        }

        $booking->update($updateData);

        return back();
    }

    public function calendar()
    {
        $bookings = EventBooking::with('hall')
            ->where('hotel_id', session('hotel_id'))
            ->get()
            ->map(fn($booking) => [
                'id' => $booking->id,
                'title' => $booking->event_name,
                'start' => $booking->start_date->format('Y-m-d') . 'T' . $booking->start_time,
                'end' => $booking->end_date->format('Y-m-d') . 'T' . $booking->end_time,
                'status' => $booking->status,
                'hall' => $booking->hall->name ?? null,
            ]);

        return Inertia::render('Banquet/Calendar', [
            'bookings' => $bookings,
        ]);
    }
}
