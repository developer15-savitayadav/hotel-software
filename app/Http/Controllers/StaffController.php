<?php

namespace App\Http\Controllers;

use App\Models\Staff;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class StaffController extends Controller
{
    public function index(Request $request)
    {
        $staff = Staff::where('hotel_id', session('hotel_id'))
            ->when($request->search, fn ($q, $s) => $q->where(function ($q) use ($s) {
                $q->where('first_name', 'like', "%{$s}%")
                    ->orWhere('last_name', 'like', "%{$s}%")
                    ->orWhere('employee_id', 'like', "%{$s}%");
            }))
            ->when($request->department, fn ($q, $d) => $q->where('department', $d))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Staff/Index', [
            'staff' => $staff,
            'filters' => $request->only(['search', 'department']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Staff/Create');
    }

    public function store(Request $request)
    {
        $hotelId = session('hotel_id');

        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255|unique:staff,email,NULL,id,hotel_id,' . $hotelId,
            'phone' => 'nullable|string|max:50',
            'department' => 'required|string|max:100',
            'designation' => 'required|string|max:100',
            'salary' => 'nullable|numeric|min:0',
            'joining_date' => 'nullable|date',
            'emergency_contact_name' => 'nullable|string|max:255',
            'emergency_contact_phone' => 'nullable|string|max:50',
        ]);

        $validated['hotel_id'] = $hotelId;

        $validated['employee_id'] = DB::transaction(function () use ($hotelId) {
            $lastId = Staff::where('hotel_id', $hotelId)
                ->lockForUpdate()
                ->max('id') ?? 0;
            return 'STF-' . date('Y') . '-' . str_pad($lastId + 1, 4, '0', STR_PAD_LEFT);
        });

        Staff::create($validated);

        return redirect()->route('staff.index')->with('success', 'Staff member created.');
    }

    public function show(Staff $staff)
    {
        $staff->load(['shifts', 'attendances', 'leaves']);

        return Inertia::render('Staff/Show', ['staff' => $staff]);
    }

    public function edit(Staff $staff)
    {
        return Inertia::render('Staff/Edit', ['staff' => $staff]);
    }

    public function update(Request $request, Staff $staff)
    {
        $hotelId = session('hotel_id');

        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255|unique:staff,email,' . $staff->id . ',id,hotel_id,' . $hotelId,
            'phone' => 'nullable|string|max:50',
            'department' => 'required|string|max:100',
            'designation' => 'required|string|max:100',
            'salary' => 'nullable|numeric|min:0',
            'joining_date' => 'nullable|date',
            'emergency_contact_name' => 'nullable|string|max:255',
            'emergency_contact_phone' => 'nullable|string|max:50',
        ]);

        $staff->update($validated);

        return redirect()->route('staff.index')->with('success', 'Staff member updated.');
    }

    public function destroy(Staff $staff)
    {
        $staff->delete();

        return redirect()->route('staff.index')->with('success', 'Staff member deleted.');
    }

    public function toggleStatus(Staff $staff)
    {
        $staff->update(['is_active' => !$staff->is_active]);

        return redirect()->back()->with('success', 'Staff status updated.');
    }
}
