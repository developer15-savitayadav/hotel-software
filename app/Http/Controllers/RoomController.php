<?php

namespace App\Http\Controllers;

use App\Models\Bed;
use App\Models\Building;
use App\Models\Floor;
use App\Models\Room;
use App\Models\RoomImage;
use App\Models\RoomType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoomController extends Controller
{
    public function index(Request $request)
    {
        $rooms = Room::with('roomType', 'building', 'floor')
            ->where('hotel_id', session('hotel_id'))
            ->when($request->status, fn ($q, $s) => $q->where('status', $s))
            ->when($request->search, fn ($q, $s) => $q->where('room_number', 'like', "%{$s}%"))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Rooms/Index', [
            'rooms' => $rooms,
            'filters' => $request->only(['status', 'search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Rooms/Create', [
            'roomTypes' => RoomType::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'buildings' => Building::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'floors' => Floor::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $hotelId = session('hotel_id');

        $validated = $request->validate([
            'building_id' => 'nullable|exists:buildings,id',
            'floor_id' => 'nullable|exists:floors,id',
            'room_type_id' => 'required|exists:room_types,id',
            'room_number' => 'required|string|max:50|unique:rooms,room_number,NULL,id,hotel_id,' . $hotelId,
            'status' => 'nullable|string|in:available,occupied,dirty,reserved,maintenance',
            'view_type' => 'nullable|string|max:50',
            'has_balcony' => 'nullable|boolean',
            'is_accessible' => 'nullable|boolean',
            'is_smoking' => 'nullable|boolean',
            'facilities' => 'nullable|array',
            'is_active' => 'nullable|boolean',
            'notes' => 'nullable|string',
        ]);

        $validated['hotel_id'] = $hotelId;
        Room::create($validated);

        return redirect()->route('rooms.index')->with('success', 'Room created.');
    }

    public function show(Room $room)
    {
        $room->load('roomType', 'beds', 'images');

        return Inertia::render('Rooms/Show', ['room' => $room]);
    }

    public function edit(Room $room)
    {
        return Inertia::render('Rooms/Edit', [
            'room' => $room,
            'roomTypes' => RoomType::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'buildings' => Building::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'floors' => Floor::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function update(Request $request, Room $room)
    {
        $hotelId = session('hotel_id');

        $validated = $request->validate([
            'building_id' => 'nullable|exists:buildings,id',
            'floor_id' => 'nullable|exists:floors,id',
            'room_type_id' => 'required|exists:room_types,id',
            'room_number' => 'required|string|max:50|unique:rooms,room_number,' . $room->id . ',id,hotel_id,' . $hotelId,
            'status' => 'nullable|string|in:available,occupied,dirty,reserved,maintenance',
            'view_type' => 'nullable|string|max:50',
            'has_balcony' => 'nullable|boolean',
            'is_accessible' => 'nullable|boolean',
            'is_smoking' => 'nullable|boolean',
            'facilities' => 'nullable|array',
            'notes' => 'nullable|string',
            'is_active' => 'nullable|boolean',
        ]);

        $room->update($validated);

        return redirect()->route('rooms.index')->with('success', 'Room updated.');
    }

    public function destroy(Room $room)
    {
        $room->delete();

        return redirect()->route('rooms.index')->with('success', 'Room deleted.');
    }

    public function updateStatus(Request $request, Room $room)
    {
        $request->validate(['status' => 'required|string|in:available,occupied,dirty,reserved,maintenance']);
        $room->update(['status' => $request->status]);

        return redirect()->back()->with('success', 'Room status updated.');
    }

    public function uploadImages(Request $request, Room $room)
    {
        $request->validate([
            'images' => 'required|array',
            'images.*' => 'image|max:5120',
        ]);

        foreach ($request->file('images') as $index => $image) {
            $path = $image->store('rooms/' . $room->id, 'public');
            RoomImage::create([
                'hotel_id' => session('hotel_id'),
                'room_id' => $room->id,
                'path' => $path,
                'sort_order' => $index,
                'is_primary' => $index === 0,
            ]);
        }

        return redirect()->back()->with('success', 'Images uploaded.');
    }

    public function deleteImage(Room $room, RoomImage $image)
    {
        $image->delete();

        return redirect()->back()->with('success', 'Image deleted.');
    }

    public function availability(Request $request)
    {
        $rooms = Room::with('roomType')
            ->where('hotel_id', session('hotel_id'))
            ->where('is_active', true)
            ->get();

        return Inertia::render('Rooms/Availability', ['rooms' => $rooms]);
    }
}
