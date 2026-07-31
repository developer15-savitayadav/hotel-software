<?php

namespace App\Http\Controllers;

use App\Models\Folio;
use App\Models\Guest;
use App\Models\Invoice;
use App\Models\Payment;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PaymentController extends Controller
{
    public function index()
    {
        $query = Payment::with('guest', 'reservation')->where('hotel_id', session('hotel_id'));

        if (request('date')) {
            $query->whereDate('created_at', request('date'));
        }

        if (request('method')) {
            $query->where('method', request('method'));
        }

        if (request('status')) {
            $query->where('status', request('status'));
        }

        if (request('search')) {
            $s = request('search');
            $query->where(function ($q) use ($s) {
                $q->where('payment_number', 'like', "%{$s}%")
                  ->orWhereHas('guest', fn ($q) => $q->where('first_name', 'like', "%{$s}%")->orWhere('last_name', 'like', "%{$s}%"));
            });
        }

        $payments = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('Payments/Index', [
            'payments' => $payments,
        ]);
    }

    public function create()
    {
        $guests = Guest::where('hotel_id', session('hotel_id'))->get();
        $reservations = Reservation::where('hotel_id', session('hotel_id'))->get();
        $invoices = Invoice::where('hotel_id', session('hotel_id'))->get();

        return Inertia::render('Payments/Create', [
            'guests' => $guests,
            'reservations' => $reservations,
            'invoices' => $invoices,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'guest_id' => 'required|exists:guests,id',
            'reservation_id' => 'nullable|exists:reservations,id',
            'invoice_id' => 'nullable|exists:invoices,id',
            'folio_id' => 'nullable|exists:folios,id',
            'type' => 'required|string|in:payment,refund',
            'method' => 'required|string|in:cash,card,bank_transfer,cheque,online',
            'amount' => 'required|numeric|min:0.01',
            'transaction_id' => 'nullable|string|max:255',
            'card_last_four' => 'nullable|string|size:4',
            'notes' => 'nullable|string',
        ]);

        $hotelId = session('hotel_id');

        try {
            DB::transaction(function () use ($hotelId, $validated) {
                $todayCount = Payment::where('hotel_id', $hotelId)
                    ->whereDate('created_at', today())
                    ->lockForUpdate()
                    ->count();

                $data = $validated;
                $data['hotel_id'] = $hotelId;
                $data['status'] = 'completed';
                $data['received_by'] = auth()->id();
                $data['payment_number'] = 'PAY-' . now()->format('Ymd') . '-' . str_pad($todayCount + 1, 4, '0', STR_PAD_LEFT);

                $payment = Payment::create($data);

                if ($validated['invoice_id']) {
                    $invoice = Invoice::findOrFail($validated['invoice_id']);
                    $invoice->paid_amount += $validated['amount'];
                    $invoice->balance = $invoice->total_amount - $invoice->paid_amount;
                    $invoice->status = $invoice->balance <= 0 ? 'paid' : ($invoice->balance < $invoice->total_amount ? 'partial' : $invoice->status);
                    $invoice->save();
                }

                if (!empty($validated['folio_id'])) {
                    $folio = Folio::findOrFail($validated['folio_id']);
                    $folio->paid_amount += $validated['amount'];
                    $folio->balance = $folio->total_amount - $folio->paid_amount;
                    $folio->save();
                }
            });

            return redirect()->route('payments.index')->with('success', 'Payment recorded.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to record payment. Please try again.')->withInput();
        }
    }

    public function show(Payment $payment)
    {
        $payment->load(['guest', 'reservation', 'invoice']);

        return Inertia::render('Payments/Show', [
            'payment' => $payment,
        ]);
    }

    public function refund(Request $request, Payment $payment)
    {
        $validated = $request->validate([
            'refund_amount' => 'required|numeric|min:0.01|max:' . ($payment->amount - ($payment->refund_amount ?? 0)),
        ]);

        try {
            DB::transaction(function () use ($validated, $payment) {
                $todayCount = Payment::where('hotel_id', session('hotel_id'))
                    ->where('type', 'refund')
                    ->whereDate('created_at', today())
                    ->lockForUpdate()
                    ->count();

                Payment::create([
                    'hotel_id' => session('hotel_id'),
                    'payment_number' => 'REF-' . now()->format('Ymd') . '-' . str_pad($todayCount + 1, 4, '0', STR_PAD_LEFT),
                    'guest_id' => $payment->guest_id,
                    'reservation_id' => $payment->reservation_id,
                    'invoice_id' => $payment->invoice_id,
                    'folio_id' => $payment->folio_id,
                    'type' => 'refund',
                    'method' => $payment->method,
                    'amount' => $validated['refund_amount'],
                    'status' => 'completed',
                    'received_by' => auth()->id(),
                ]);

                $payment->increment('refund_amount', $validated['refund_amount']);
                $payment->status = $payment->refund_amount >= $payment->amount ? 'refunded' : 'partial_refund';
                $payment->save();
            });

            return back()->with('success', 'Refund processed.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to process refund.');
        }
    }

    public function receipt(Payment $payment)
    {
        $payment->load(['guest', 'reservation', 'invoice']);

        return Inertia::render('Payments/Receipt', [
            'payment' => $payment,
        ]);
    }
}
