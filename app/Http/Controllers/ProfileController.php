<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function edit(Request $request)
    {
        $user = $request->user();
        $page = $user->hasSlugRole('super-admin') ? 'Profile/Edit' : 'UserProfile/Edit';

        return Inertia::render($page, [
            'user' => $user,
        ]);
    }

    public function update(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => ['required', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'phone' => 'nullable|string|max:50',
            'country' => 'nullable|string|max:100',
        ]);

        $validated['name'] = trim($validated['first_name'] . ' ' . $validated['last_name']);

        $user->update($validated);

        return back()->with('success', 'Profile updated successfully.');
    }

    public function destroy(Request $request)
    {
        $request->validate([
            'password' => 'required|current_password',
        ]);

        $user = $request->user();
        $user->delete();
        Auth::logout();

        return redirect('/');
    }

    public function updatePassword(Request $request)
    {
        $request->validate([
            'current_password' => 'required|current_password',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $request->user()->update([
            'password' => Hash::make($request->password),
        ]);

        return back()->with('success', 'Password updated successfully.');
    }

    public function updateNotifications(Request $request)
    {
        $validated = $request->validate([
            'email_notifications' => 'boolean',
            'sms_notifications' => 'boolean',
            'push_notifications' => 'boolean',
            'marketing_emails' => 'boolean',
            'booking_confirmations' => 'boolean',
            'special_offers' => 'boolean',
        ]);

        $request->user()->update($validated);

        return back()->with('success', 'Notification preferences updated successfully.');
    }

    public function updateTravelPreferences(Request $request)
    {
        $validated = $request->validate([
            'loyalty_program' => 'boolean',
            'room_type_preference' => 'nullable|string|max:255',
            'pillow_type' => 'nullable|string|max:255',
            'extra_beds' => 'boolean',
            'airport_transfer' => 'boolean',
            'dietary_preferences' => 'nullable|string|max:500',
        ]);

        $request->user()->update($validated);

        return back()->with('success', 'Travel preferences updated successfully.');
    }

    public function updateAvatar(Request $request)
    {
        $request->validate([
            'avatar' => 'required|image|max:2048',
        ]);

        $path = $request->file('avatar')->store('avatars', 'public');

        $request->user()->update([
            'avatar' => $path,
        ]);

        return back()->with('success', 'Avatar updated successfully.');
    }
}
