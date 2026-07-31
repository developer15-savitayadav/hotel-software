<?php

namespace App\Http\Controllers;

use App\Models\Folio;
use App\Models\Guest;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class InvoiceController extends Controller
{
    public function index()
    {
        $query = Invoice::with('guest', 'reservation')->where('hotel_id', session('hotel_id'));

        if (request('status')) {
            $query->where('status', request('status'));
        }

        if (request('search')) {
            $s = request('search');
            $query->where(function ($q) use ($s) {
                $q->where('invoice_number', 'like', "%{$s}%")
                  ->orWhereHas('guest', fn ($q) => $q->where('first_name', 'like', "%{$s}%")->orWhere('last_name', 'like', "%{$s}%"));
            });
        }

        if (request('date')) {
            $query->whereDate('created_at', request('date'));
        }

        $invoices = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('Invoices/Index', [
            'invoices' => $invoices,
        ]);
    }

    public function create()
    {
        $guests = Guest::where('hotel_id', session('hotel_id'))->get();
        $reservations = Reservation::where('hotel_id', session('hotel_id'))->get();
        $folios = Folio::where('hotel_id', session('hotel_id'))->get();

        return Inertia::render('Invoices/Create', [
            'guests' => $guests,
            'reservations' => $reservations,
            'folios' => $folios,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'guest_id' => 'required|exists:guests,id',
            'reservation_id' => 'nullable|exists:reservations,id',
            'folio_id' => 'nullable|exists:folios,id',
            'due_date' => 'required|date',
            'notes' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.description' => 'required|string|max:255',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        $hotelId = session('hotel_id');

        $subtotal = collect($validated['items'])->sum(fn ($item) => $item['quantity'] * $item['unit_price']);
        $taxAmount = round($subtotal * 0.1, 2);
        $totalAmount = $subtotal + $taxAmount;

        try {
            $invoice = DB::transaction(function () use ($hotelId, $validated, $subtotal, $taxAmount, $totalAmount) {
                $todayCount = Invoice::where('hotel_id', $hotelId)
                    ->whereDate('created_at', today())
                    ->lockForUpdate()
                    ->count();

                $invoice = Invoice::create([
                    'hotel_id' => $hotelId,
                    'invoice_number' => 'INV-' . now()->format('Ymd') . '-' . str_pad($todayCount + 1, 4, '0', STR_PAD_LEFT),
                    'guest_id' => $validated['guest_id'],
                    'reservation_id' => $validated['reservation_id'] ?? null,
                    'folio_id' => $validated['folio_id'] ?? null,
                    'subtotal' => $subtotal,
                    'tax_amount' => $taxAmount,
                    'discount_amount' => 0,
                    'total_amount' => $totalAmount,
                    'paid_amount' => 0,
                    'balance' => $totalAmount,
                    'due_date' => $validated['due_date'],
                    'status' => 'pending',
                    'notes' => $validated['notes'] ?? null,
                    'created_by' => auth()->id(),
                ]);

                foreach ($validated['items'] as $item) {
                    $itemTotal = $item['quantity'] * $item['unit_price'];
                    InvoiceItem::create([
                        'hotel_id' => $hotelId,
                        'invoice_id' => $invoice->id,
                        'description' => $item['description'],
                        'quantity' => $item['quantity'],
                        'unit_price' => $item['unit_price'],
                        'total_amount' => $itemTotal,
                    ]);
                }

                return $invoice;
            });

            return redirect()->route('invoices.index')->with('success', 'Invoice created.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to create invoice. Please try again.')->withInput();
        }
    }

    public function show(Invoice $invoice)
    {
        $invoice->load(['items', 'payments']);

        return Inertia::render('Invoices/Show', [
            'invoice' => $invoice,
        ]);
    }

    public function edit(Invoice $invoice)
    {
        $invoice->load('items');

        return Inertia::render('Invoices/Edit', [
            'invoice' => $invoice,
        ]);
    }

    public function update(Request $request, Invoice $invoice)
    {
        $validated = $request->validate([
            'due_date' => 'required|date',
            'notes' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.description' => 'required|string|max:255',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        $subtotal = collect($validated['items'])->sum(fn ($item) => $item['quantity'] * $item['unit_price']);
        $taxAmount = round($subtotal * 0.1, 2);
        $totalAmount = $subtotal + $taxAmount;

        try {
            DB::transaction(function () use ($invoice, $validated, $subtotal, $taxAmount, $totalAmount) {
                $invoice->update([
                    'subtotal' => $subtotal,
                    'tax_amount' => $taxAmount,
                    'total_amount' => $totalAmount,
                    'balance' => $totalAmount - $invoice->paid_amount,
                    'due_date' => $validated['due_date'],
                    'notes' => $validated['notes'] ?? null,
                ]);

                $invoice->items()->delete();

                foreach ($validated['items'] as $item) {
                    $itemTotal = $item['quantity'] * $item['unit_price'];
                    InvoiceItem::create([
                        'hotel_id' => session('hotel_id'),
                        'invoice_id' => $invoice->id,
                        'description' => $item['description'],
                        'quantity' => $item['quantity'],
                        'unit_price' => $item['unit_price'],
                        'total_amount' => $itemTotal,
                    ]);
                }
            });

            return back()->with('success', 'Invoice updated.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to update invoice.');
        }
    }

    public function updateStatus(Request $request, Invoice $invoice)
    {
        $validated = $request->validate([
            'status' => 'required|in:paid,overdue,cancelled,pending',
        ]);

        if ($validated['status'] === 'paid') {
            return $this->markPaid($invoice);
        }

        if ($validated['status'] === 'overdue') {
            return $this->markOverdue($invoice);
        }

        $invoice->update(['status' => $validated['status']]);

        return back()->with('success', 'Invoice status updated.');
    }

    public function markPaid(Invoice $invoice)
    {
        if ($invoice->status === 'paid') {
            return back()->with('error', 'Invoice is already marked as paid.');
        }

        $invoice->update([
            'status' => 'paid',
            'paid_amount' => $invoice->total_amount,
            'balance' => 0,
        ]);

        return back()->with('success', 'Invoice marked as paid.');
    }

    public function markOverdue(Invoice $invoice)
    {
        if (in_array($invoice->status, ['paid', 'cancelled'])) {
            return back()->with('error', 'Cannot mark a paid or cancelled invoice as overdue.');
        }

        $invoice->update(['status' => 'overdue']);

        return back()->with('success', 'Invoice marked as overdue.');
    }

    public function destroy(Invoice $invoice)
    {
        if ($invoice->status === 'paid') {
            return back()->with('error', 'Cannot delete a paid invoice.');
        }

        $invoice->delete();

        return back()->with('success', 'Invoice deleted.');
    }
}
