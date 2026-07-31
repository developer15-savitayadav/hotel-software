<?php

namespace App\Http\Controllers;

use App\Models\GuestStay;
use App\Models\LaundryItem;
use App\Models\LaundryOrder;
use App\Models\LaundryOrderItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LaundryController extends Controller
{
    public function index()
    {
        $query = LaundryOrder::with(['guestStay', 'room'])
            ->where('hotel_id', session('hotel_id'));

        if (request('status')) {
            $query->where('status', request('status'));
        }

        return Inertia::render('Laundry/Index', [
            'orders' => $query->latest()->paginate(20)->withQueryString(),
        ]);
    }

    public function create()
    {
        $hotelId = session('hotel_id');

        return Inertia::render('Laundry/Create', [
            'laundryItems' => LaundryItem::where('hotel_id', $hotelId)->where('is_active', true)->get(),
            'guestStays' => GuestStay::where('hotel_id', $hotelId)->where('status', 'checked_in')->with('room')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'guest_stay_id' => 'required|exists:guest_stays,id',
            'room_id' => 'required|exists:rooms,id',
            'notes' => 'nullable|string|max:1000',
            'items' => 'required|array|min:1',
            'items.*.laundry_item_id' => 'required|exists:laundry_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
            'items.*.special_instructions' => 'nullable|string|max:500',
        ]);

        $hotelId = session('hotel_id');
        $subtotal = 0;

        foreach ($validated['items'] as $item) {
            $subtotal += $item['unit_price'] * $item['quantity'];
        }

        $taxRate = 0.1;
        $taxAmount = round($subtotal * $taxRate, 2);
        $totalAmount = $subtotal + $taxAmount;

        $order = LaundryOrder::create([
            'hotel_id' => $hotelId,
            'order_number' => 'LO-' . strtoupper(uniqid()),
            'guest_stay_id' => $validated['guest_stay_id'],
            'room_id' => $validated['room_id'],
            'status' => 'pending',
            'subtotal' => $subtotal,
            'tax_amount' => $taxAmount,
            'total_amount' => $totalAmount,
            'notes' => $validated['notes'] ?? null,
            'created_by' => auth()->id(),
        ]);

        foreach ($validated['items'] as $item) {
            LaundryOrderItem::create([
                'hotel_id' => $hotelId,
                'laundry_order_id' => $order->id,
                'laundry_item_id' => $item['laundry_item_id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'total_price' => $item['unit_price'] * $item['quantity'],
                'special_instructions' => $item['special_instructions'] ?? null,
            ]);
        }

        return redirect()->route('laundry.index');
    }

    public function show(LaundryOrder $laundryOrder)
    {
        return Inertia::render('Laundry/Show', [
            'laundryOrder' => $laundryOrder->load(['laundryOrderItems.laundryItem', 'guestStay.room']),
        ]);
    }

    public function updateStatus(Request $request, LaundryOrder $order)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,in_progress,ready,picked_up,completed,cancelled',
        ]);

        if (in_array($validated['status'], ['completed', 'picked_up'])) {
            $validated['completed_at'] = now();
        }

        if ($validated['status'] === 'in_progress') {
            $validated['picked_up_at'] = now();
        }

        $order->update($validated);

        return back();
    }

    public function items()
    {
        return Inertia::render('Laundry/Items', [
            'laundryItems' => LaundryItem::where('hotel_id', session('hotel_id'))->latest()->get(),
        ]);
    }

    public function storeItem(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'category' => 'nullable|string|max:255',
            'processing_time_hours' => 'nullable|integer|min:0',
            'is_active' => 'nullable|boolean',
        ]);

        $validated['hotel_id'] = session('hotel_id');

        LaundryItem::create($validated);

        return back();
    }

    public function updateItem(Request $request, LaundryItem $item)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'price' => 'sometimes|required|numeric|min:0',
            'category' => 'nullable|string|max:255',
            'processing_time_hours' => 'nullable|integer|min:0',
            'is_active' => 'nullable|boolean',
        ]);

        $item->update($validated);

        return back();
    }

    public function destroyItem(LaundryItem $item)
    {
        $item->delete();

        return back();
    }
}
