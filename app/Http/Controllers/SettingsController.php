<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index(Request $request)
    {
        $settings = Setting::where('hotel_id', session('hotel_id'))
            ->get()
            ->groupBy('group');

        return Inertia::render('Settings/Index', ['settings' => $settings]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'settings' => 'required|array',
            'settings.*.group' => 'required|string|max:50',
            'settings.*.key' => 'required|string|max:50',
            'settings.*.value' => 'nullable|string',
            'settings.*.type' => 'nullable|string|max:30',
        ]);

        $hotelId = session('hotel_id');

        foreach ($validated['settings'] as $item) {
            Setting::updateOrCreate(
                ['hotel_id' => $hotelId, 'group' => $item['group'], 'key' => $item['key']],
                ['value' => $item['value'] ?? null, 'type' => $item['type'] ?? 'text']
            );
        }

        return redirect()->back()->with('success', 'Settings updated.');
    }

    public function getGroup(string $group)
    {
        $settings = Setting::where('hotel_id', session('hotel_id'))
            ->where('group', $group)
            ->get()
            ->pluck('value', 'key');

        return response()->json($settings);
    }

    public function set(Request $request, string $group, string $key)
    {
        $validated = $request->validate([
            'value' => 'nullable|string',
        ]);

        Setting::updateOrCreate(
            ['hotel_id' => session('hotel_id'), 'group' => $group, 'key' => $key],
            ['value' => $validated['value'] ?? null]
        );

        return redirect()->back()->with('success', 'Setting updated.');
    }
}
