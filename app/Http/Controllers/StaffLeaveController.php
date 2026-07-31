<?php

namespace App\Http\Controllers;

use App\Models\StaffLeave;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StaffLeaveController extends Controller
{
    public function index(Request $request)
    {
        $query = StaffLeave::with('staff', 'approvedBy')
            ->where('hotel_id', session('hotel_id'));

        if ($request->status) {
            $query->where('status', $request->status);
        }

        $leaves = $query->latest('start_date')->paginate(20);

        return Inertia::render('Staff/Leaves', [
            'leaves' => $leaves,
            'staffList' => \App\Models\Staff::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(['id', 'first_name', 'last_name', 'employee_id']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'staff_id' => 'required|exists:staff,id',
            'leave_type' => 'required|string|max:50',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'days' => 'required|integer|min:1',
            'reason' => 'nullable|string',
        ]);

        $validated['hotel_id'] = session('hotel_id');
        $validated['status'] = 'pending';

        StaffLeave::create($validated);

        return redirect()->back()->with('success', 'Leave request submitted.');
    }

    public function approve(StaffLeave $leave)
    {
        $leave->update([
            'status' => 'approved',
            'approved_by' => auth()->id(),
            'approved_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Leave approved.');
    }

    public function reject(StaffLeave $leave)
    {
        $leave->update(['status' => 'rejected']);

        return redirect()->back()->with('success', 'Leave rejected.');
    }

    public function destroy(StaffLeave $leave)
    {
        $leave->delete();

        return redirect()->back()->with('success', 'Leave record deleted.');
    }
}
