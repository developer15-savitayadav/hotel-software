<?php

namespace App\Http\Controllers;

use App\Models\StaffAttendance;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StaffAttendanceController extends Controller
{
    public function index(Request $request)
    {
        $query = StaffAttendance::with('staff')
            ->where('hotel_id', session('hotel_id'));

        if ($request->date) {
            $query->whereDate('date', $request->date);
        }

        if ($request->staff_id) {
            $query->where('staff_id', $request->staff_id);
        }

        $attendances = $query->latest('date')->paginate(20);

        return Inertia::render('Staff/Attendance', [
            'attendances' => $attendances,
            'staffList' => \App\Models\Staff::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(['id', 'first_name', 'last_name', 'employee_id']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'staff_id' => 'required|exists:staff,id',
            'date' => 'required|date',
            'check_in' => 'nullable|date_format:H:i',
            'status' => 'required|string|in:present,absent,late,half_day,leave',
            'notes' => 'nullable|string',
        ]);

        $validated['hotel_id'] = session('hotel_id');

        StaffAttendance::updateOrCreate(
            ['hotel_id' => $validated['hotel_id'], 'staff_id' => $validated['staff_id'], 'date' => $validated['date']],
            $validated
        );

        return redirect()->back()->with('success', 'Attendance recorded.');
    }

    public function update(Request $request, StaffAttendance $attendance)
    {
        $validated = $request->validate([
            'check_out' => 'nullable|date_format:H:i',
            'status' => 'nullable|string|in:present,absent,late,half_day,leave',
            'notes' => 'nullable|string',
        ]);

        $attendance->update($validated);

        return redirect()->back()->with('success', 'Attendance updated.');
    }

    public function destroy(StaffAttendance $attendance)
    {
        $attendance->delete();

        return redirect()->back()->with('success', 'Attendance record deleted.');
    }

    public function bulkMark(Request $request)
    {
        $validated = $request->validate([
            'records' => 'required|array',
            'records.*.staff_id' => 'required|exists:staff,id',
            'records.*.status' => 'required|string|in:present,absent,late,half_day,leave',
            'date' => 'required|date',
        ]);

        $hotelId = session('hotel_id');

        foreach ($validated['records'] as $record) {
            StaffAttendance::updateOrCreate(
                ['hotel_id' => $hotelId, 'staff_id' => $record['staff_id'], 'date' => $validated['date']],
                ['hotel_id' => $hotelId, 'staff_id' => $record['staff_id'], 'date' => $validated['date'], 'status' => $record['status']]
            );
        }

        return redirect()->back()->with('success', 'Bulk attendance marked.');
    }
}
