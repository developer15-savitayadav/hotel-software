<?php

namespace App\Http\Controllers;

use App\Models\Expense;
use App\Models\Folio;
use App\Models\FolioItem;
use App\Models\Guest;
use App\Models\Invoice;
use App\Models\Payment;
use App\Models\Reservation;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index()
    {
        $hotelId = session('hotel_id');

        $totalRevenue = Payment::where('hotel_id', $hotelId)->where('status', 'completed')->sum('amount');
        $totalExpenses = Expense::where('hotel_id', $hotelId)->where('status', 'approved')->sum('total_amount');
        $totalGuests = Guest::where('hotel_id', $hotelId)->count();
        $totalReservations = Reservation::where('hotel_id', $hotelId)->count();

        return Inertia::render('Reports/Index', [
            'totalRevenue' => $totalRevenue,
            'totalExpenses' => $totalExpenses,
            'netProfit' => $totalRevenue - $totalExpenses,
            'totalGuests' => $totalGuests,
            'totalReservations' => $totalReservations,
        ]);
    }

    public function occupancy(Request $request)
    {
        $hotelId = session('hotel_id');
        $dateFrom = $request->date_from ?? now()->startOfMonth()->toDateString();
        $dateTo = $request->date_to ?? now()->toDateString();

        $totalRooms = Room::where('hotel_id', $hotelId)->where('is_active', true)->count();
        $occupiedRooms = Room::where('hotel_id', $hotelId)->where('status', 'occupied')->count();
        $availableRooms = Room::where('hotel_id', $hotelId)->where('status', 'available')->count();
        $maintenanceRooms = Room::where('hotel_id', $hotelId)->where('status', 'maintenance')->count();

        $occupancyRate = $totalRooms > 0 ? round(($occupiedRooms / $totalRooms) * 100, 1) : 0;

        return Inertia::render('Reports/Occupancy', [
            'totalRooms' => $totalRooms,
            'occupiedRooms' => $occupiedRooms,
            'availableRooms' => $availableRooms,
            'maintenanceRooms' => $maintenanceRooms,
            'occupancyRate' => $occupancyRate,
            'dateFrom' => $dateFrom,
            'dateTo' => $dateTo,
        ]);
    }

    public function revenue(Request $request)
    {
        $hotelId = session('hotel_id');
        $dateFrom = $request->date_from ?? now()->startOfMonth()->toDateString();
        $dateTo = $request->date_to ?? now()->toDateString();

        $totalRevenue = Payment::where('hotel_id', $hotelId)->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->where('status', 'completed')->sum('amount');
        $roomCharges = FolioItem::where('hotel_id', $hotelId)->where('type', 'room_charge')->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->sum('total_amount');
        $fbRevenue = FolioItem::where('hotel_id', $hotelId)->where('type', 'food_beverage')->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->sum('total_amount');
        $spaRevenue = FolioItem::where('hotel_id', $hotelId)->where('type', 'spa')->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->sum('total_amount');
        $otherRevenue = $totalRevenue - $roomCharges - $fbRevenue - $spaRevenue;

        return Inertia::render('Reports/Revenue', [
            'totalRevenue' => $totalRevenue,
            'roomCharges' => $roomCharges,
            'fbRevenue' => $fbRevenue,
            'spaRevenue' => $spaRevenue,
            'otherRevenue' => max(0, $otherRevenue),
            'dateFrom' => $dateFrom,
            'dateTo' => $dateTo,
        ]);
    }

    public function guestReport()
    {
        $hotelId = session('hotel_id');
        $totalGuests = Guest::where('hotel_id', $hotelId)->count();
        $newGuests = Guest::where('hotel_id', $hotelId)->where('total_stays', '<=', 1)->count();
        $returningGuests = $totalGuests - $newGuests;
        $vipGuests = Guest::where('hotel_id', $hotelId)->where('is_vip', true)->count();
        $topGuests = Guest::where('hotel_id', $hotelId)->orderByDesc('total_spent')->limit(10)->get();

        return Inertia::render('Reports/Guests', [
            'totalGuests' => $totalGuests,
            'newGuests' => $newGuests,
            'returningGuests' => $returningGuests,
            'vipGuests' => $vipGuests,
            'topGuests' => $topGuests,
        ]);
    }

    public function financial(Request $request)
    {
        $hotelId = session('hotel_id');
        $dateFrom = $request->date_from ?? now()->startOfMonth()->toDateString();
        $dateTo = $request->date_to ?? now()->toDateString();

        $revenue = Payment::where('hotel_id', $hotelId)->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->where('status', 'completed')->sum('amount');
        $expenses = \App\Models\Expense::where('hotel_id', $hotelId)->where('status', 'approved')->whereBetween('expense_date', [$dateFrom, $dateTo])->sum('total_amount');
        $pendingPayments = Payment::where('hotel_id', $hotelId)->where('status', 'pending')->sum('amount');
        $outstandingInvoices = Invoice::where('hotel_id', $hotelId)->where('status', '!=', 'paid')->sum('balance');

        return Inertia::render('Reports/Financial', [
            'revenue' => $revenue,
            'expenses' => $expenses,
            'netProfit' => $revenue - $expenses,
            'pendingPayments' => $pendingPayments,
            'outstandingInvoices' => $outstandingInvoices,
            'dateFrom' => $dateFrom,
            'dateTo' => $dateTo,
        ]);
    }

    public function export(Request $request)
    {
        $request->validate([
            'report_type' => 'required|string|in:occupancy,revenue,guests,financial',
            'format' => 'required|string|in:csv,excel',
            'date_from' => 'nullable|date',
            'date_to' => 'nullable|date',
        ]);

        return response()->json(['message' => 'Export functionality coming soon.']);
    }
}
