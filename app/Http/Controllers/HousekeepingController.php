<?php

namespace App\Http\Controllers;

use App\Models\HousekeepingTask;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HousekeepingController extends Controller
{
    public function index()
    {
        $query = HousekeepingTask::with(['room', 'staff'])
            ->where('hotel_id', session('hotel_id'));

        if (request('status')) {
            $query->where('status', request('status'));
        }

        return Inertia::render('Housekeeping/Index', [
            'tasks' => $query->latest()->paginate(20)->withQueryString(),
            'staff' => \App\Models\Staff::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'rooms' => Room::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'room_id' => 'required|exists:rooms,id',
            'staff_id' => 'nullable|exists:staff,id',
            'task_type' => 'required|string|max:255',
            'priority' => 'required|in:low,medium,high,urgent',
            'status' => 'required|in:pending,in_progress,completed,inspected',
            'scheduled_at' => 'nullable|date',
            'notes' => 'nullable|string|max:1000',
        ]);

        $validated['hotel_id'] = session('hotel_id');

        HousekeepingTask::create($validated);

        return back();
    }

    public function update(Request $request, HousekeepingTask $task)
    {
        $validated = $request->validate([
            'room_id' => 'sometimes|exists:rooms,id',
            'staff_id' => 'nullable|exists:staff,id',
            'task_type' => 'sometimes|string|max:255',
            'priority' => 'sometimes|in:low,medium,high,urgent',
            'status' => 'sometimes|in:pending,in_progress,completed,inspected',
            'scheduled_at' => 'nullable|date',
            'started_at' => 'nullable|date',
            'completed_at' => 'nullable|date',
            'notes' => 'nullable|string|max:1000',
            'inspected_by' => 'nullable|exists:users,id',
            'inspected_at' => 'nullable|date',
        ]);

        $task->update($validated);

        return back();
    }

    public function destroy(HousekeepingTask $task)
    {
        $task->delete();

        return back();
    }

    public function dashboard()
    {
        $hotelId = session('hotel_id');

        $tasks = HousekeepingTask::where('hotel_id', $hotelId);

        $statusCounts = (clone $tasks)->selectRaw('status, count(*) as count')->groupBy('status')->pluck('count', 'status');
        $priorityCounts = (clone $tasks)->selectRaw('priority, count(*) as count')->groupBy('priority')->pluck('count', 'priority');
        $roomsNeedingAttention = Room::where('hotel_id', $hotelId)
            ->whereHas('housekeepingTasks', function ($q) {
                $q->whereIn('status', ['pending', 'in_progress'])->whereIn('priority', ['high', 'urgent']);
            })
            ->with('housekeepingTasks')
            ->get();

        return Inertia::render('Housekeeping/Dashboard', [
            'statusCounts' => $statusCounts,
            'priorityCounts' => $priorityCounts,
            'roomsNeedingAttention' => $roomsNeedingAttention,
        ]);
    }
}
