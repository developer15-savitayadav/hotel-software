<?php

namespace App\Http\Controllers;

use App\Models\NotificationModel;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $query = NotificationModel::where('hotel_id', session('hotel_id'))
            ->where('user_id', auth()->id());

        if ($request->type) {
            $query->where('type', $request->type);
        }
        if ($request->has('unread')) {
            $query->where('is_read', false);
        }

        $notifications = $query->latest()->paginate(20);

        return Inertia::render('Notifications/Index', ['notifications' => $notifications]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|string|max:50',
            'title' => 'required|string|max:255',
            'message' => 'nullable|string',
            'user_id' => 'nullable|exists:users,id',
        ]);

        $validated['hotel_id'] = session('hotel_id');
        $validated['user_id'] = $validated['user_id'] ?? auth()->id();

        NotificationModel::create($validated);

        return redirect()->back()->with('success', 'Notification created.');
    }

    public function markAsSent(NotificationModel $notification)
    {
        $notification->update(['status' => 'sent']);

        return redirect()->back()->with('success', 'Notification marked as sent.');
    }

    public function markAsFailed(NotificationModel $notification)
    {
        $notification->update(['status' => 'failed']);

        return redirect()->back()->with('success', 'Notification marked as failed.');
    }

    public function destroy(NotificationModel $notification)
    {
        $notification->delete();

        return redirect()->back()->with('success', 'Notification deleted.');
    }

    public function markAllRead()
    {
        NotificationModel::where('hotel_id', session('hotel_id'))
            ->where('user_id', auth()->id())
            ->where('is_read', false)
            ->update(['is_read' => true, 'read_at' => now()]);

        return redirect()->back()->with('success', 'All notifications marked as read.');
    }
}
