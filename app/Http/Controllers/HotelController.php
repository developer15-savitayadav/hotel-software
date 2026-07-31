<?php

namespace App\Http\Controllers;

use App\Models\Hotel;
use App\Models\HotelImage;
use App\Models\ResortGroup;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
 
class HotelController extends Controller
{
    public function index()
    {
        return Inertia::render('Hotels/Index', [
            'hotels' => Hotel::with('resortGroup')->latest()->paginate(20),
        ]);
    }

    public function create()
    {
        return Inertia::render('Hotels/Create', [
            'resortGroups' => ResortGroup::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:hotels,slug',
            'description' => 'nullable|string',
            'resort_group_id' => 'nullable|exists:resort_groups,id',
            'status' => 'nullable|string|max:20',
            'contact_email' => 'nullable|email|max:255',
            'contact_phone' => 'nullable|string|max:50',
            'website' => 'nullable|string|max:255',
            'address_line_1' => 'nullable|string|max:500',
            'address_line_2' => 'nullable|string|max:500',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'country' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:20',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'currency' => 'nullable|string|max:3',
            'timezone' => 'nullable|string|max:50',
            'tax_rate' => 'nullable|numeric|min:0|max:100',
            'tax_name' => 'nullable|string|max:50',
            'service_charge_rate' => 'nullable|numeric|min:0|max:100',
            'is_active' => 'boolean',
        ]);

        $validated['slug'] = $validated['slug'] ?? \Str::slug($validated['name']);
        $validated['created_by'] = auth()->id();

        Hotel::create($validated);

        return redirect()->route('hotels.index');
    }

    public function show(Hotel $hotel)
    {
        return Inertia::render('Hotels/Show', [
            'hotel' => $hotel->load([
                'buildings',
                'rooms.roomType',
                'images',
                'users',
                'resortGroup',
                'creator',
                'staff',
            ]),
            'roomCount' => $hotel->rooms()->count(),
            'staffCount' => $hotel->staff()->count(),
            'guestCount' => $hotel->guests()->count(),
            'reservationCount' => $hotel->reservations()->count(),
        ]);
    }

    public function edit(Hotel $hotel)
    {
        return Inertia::render('Hotels/Edit', [
            'hotel' => $hotel,
            'resortGroups' => ResortGroup::all(),
        ]);
    }

    public function update(Request $request, Hotel $hotel)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:hotels,slug,' . $hotel->id,
            'description' => 'nullable|string',
            'resort_group_id' => 'nullable|exists:resort_groups,id',
            'status' => 'nullable|string|max:20',
            'contact_email' => 'nullable|email|max:255',
            'contact_phone' => 'nullable|string|max:50',
            'website' => 'nullable|string|max:255',
            'address_line_1' => 'nullable|string|max:500',
            'address_line_2' => 'nullable|string|max:500',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'country' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:20',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'currency' => 'nullable|string|max:3',
            'timezone' => 'nullable|string|max:50',
            'tax_rate' => 'nullable|numeric|min:0|max:100',
            'tax_name' => 'nullable|string|max:50',
            'service_charge_rate' => 'nullable|numeric|min:0|max:100',
            'is_active' => 'boolean',
        ]);

        $hotel->update($validated);

        return back();
    }

    public function destroy(Hotel $hotel)
    {
        $hotel->delete();

        return redirect()->route('hotels.index');
    }

    public function uploadImages(Request $request, Hotel $hotel)
    {
        $validated = $request->validate([
            'images' => 'required|array|max:10',
            'images.*' => 'image|mimes:jpeg,png,webp,gif|max:5120',
        ]);

        foreach ($request->file('images') as $file) {
            $path = $file->store('hotels/' . $hotel->id, 'public');

            HotelImage::create([
                'hotel_id' => $hotel->id,
                'path' => $path,
                'original_name' => $file->getClientOriginalName(),
                'mime_type' => $file->getMimeType(),
                'size' => $file->getSize(),
            ]);
        }

        return back();
    }

    public function deleteImage(Hotel $hotel, HotelImage $image)
    {
        if ($image->hotel_id !== $hotel->id) {
            abort(403);
        }

        \Storage::disk('public')->delete($image->path);
        $image->delete();

        return back();
    }

    public function assignManager(Request $request, Hotel $hotel)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $hotel->users()->attach($validated['user_id'], ['role' => 'manager']);

        return back();
    }

    public function removeManager(Hotel $hotel, User $user)
    {
        $hotel->users()->detach($user->id);

        return back();
    }

    public function settings(Hotel $hotel)
    {
        return Inertia::render('Hotels/Settings', [
            'hotel' => $hotel,
        ]);
    }

    public function updateSettings(Request $request, Hotel $hotel)
    {
        $validated = $request->validate([
            'settings' => 'required|array',
            'settings.checkin_time' => 'nullable|string',
            'settings.checkout_time' => 'nullable|string',
            'settings.currency' => 'nullable|string|max:3',
            'settings.tax_rate' => 'nullable|numeric|min:0|max:100',
            'settings.timezone' => 'nullable|string|max:50',
            'settings.default_language' => 'nullable|string|max:10',
            'settings.invoice_prefix' => 'nullable|string|max:20',
            'settings.booking_prefix' => 'nullable|string|max:20',
        ]);

        $hotel->update(['settings' => $validated['settings']]);

        return back();
    }

    public function showSelectHotel(Request $request)
    {
        $user = $request->user();

        if ($user->hasSlugRole('super-admin')) {
            $hotels = Hotel::where('is_active', true)->get();
        } else {
            $hotels = $user->hotels;
        }

        return Inertia::render('Hotel/SelectHotel', [
            'hotels' => $hotels,
        ]);
    }

    public function selectHotel(Request $request, Hotel $hotel)
    {
        $user = $request->user();

        if ($user->hasSlugRole('super-admin')) {
            $request->session()->put('hotel_id', $hotel->id);
            return redirect()->route('dashboard');
        }

        $userHotel = $user->hotels()->where('hotels.id', $hotel->id)->first();
        if (!$userHotel) {
            abort(403, 'You do not have access to this hotel.');
        }

        $request->session()->put('hotel_id', $hotel->id);

        return redirect()->route('dashboard');
    }
}
