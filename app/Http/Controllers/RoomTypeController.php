<?php

namespace App\Http\Controllers;

use App\Models\RoomType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoomTypeController extends Controller
{
    public function index()
    {
        $roomTypes = RoomType::where('hotel_id', session('hotel_id'))->latest()->get();

        return Inertia::render('RoomTypes/Index', ['roomTypes' => $roomTypes]);
    }

    public function create()
    {
        return Inertia::render('RoomTypes/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:room_types,slug',
            'description' => 'nullable|string',
            'base_price' => 'required|numeric|min:0',
            'capacity' => 'required|integer|min:1',
            'bed_count' => 'required|integer|min:0',
            'bed_type' => 'nullable|string|max:50',
            'room_size' => 'nullable|numeric|min:0',
            'amenities' => 'nullable|string',
            'sort_order' => 'nullable|integer|min:0',
        ]);

        if (isset($validated['amenities']) && is_string($validated['amenities'])) {
            $validated['amenities'] = array_map('trim', explode(',', $validated['amenities']));
        }

        $validated['hotel_id'] = session('hotel_id');
        RoomType::create($validated);

        return redirect()->route('room-types.index')->with('success', 'Room type created.');
    }

    public function edit(RoomType $roomType)
    {
        return Inertia::render('RoomTypes/Edit', ['roomType' => $roomType]);
    }

    public function update(Request $request, RoomType $roomType)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:room_types,slug,' . $roomType->id,
            'description' => 'nullable|string',
            'base_price' => 'required|numeric|min:0',
            'capacity' => 'required|integer|min:1',
            'bed_count' => 'required|integer|min:0',
            'bed_type' => 'nullable|string|max:50',
            'room_size' => 'nullable|numeric|min:0',
            'amenities' => 'nullable|string',
            'sort_order' => 'nullable|integer|min:0',
        ]);

        if (isset($validated['amenities']) && is_string($validated['amenities'])) {
            $validated['amenities'] = array_map('trim', explode(',', $validated['amenities']));
        }

        $roomType->update($validated);

        return redirect()->route('room-types.index')->with('success', 'Room type updated.');
    }

    public function destroy(RoomType $roomType)
    {
        $roomType->delete();

        return redirect()->route('room-types.index')->with('success', 'Room type deleted.');
    }

    public function toggleStatus(RoomType $roomType)
    {
        $roomType->update(['is_active' => !$roomType->is_active]);

        return redirect()->back()->with('success', 'Room type status updated.');
    }
}
