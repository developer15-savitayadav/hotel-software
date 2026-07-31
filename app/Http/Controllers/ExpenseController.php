<?php

namespace App\Http\Controllers;

use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExpenseController extends Controller
{
    public function index(Request $request)
    {
        $query = Expense::with('category', 'supplier')
            ->where('hotel_id', session('hotel_id'));

        if ($request->status) {
            $query->where('status', $request->status);
        }
        if ($request->category_id) {
            $query->where('expense_category_id', $request->category_id);
        }
        if ($request->date_from) {
            $query->where('expense_date', '>=', $request->date_from);
        }
        if ($request->date_to) {
            $query->where('expense_date', '<=', $request->date_to);
        }

        $expenses = $query->latest('expense_date')->paginate(20);

        return Inertia::render('Expenses/Index', ['expenses' => $expenses]);
    }

    public function create()
    {
        return Inertia::render('Expenses/Create', [
            'categories' => ExpenseCategory::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'suppliers' => Supplier::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'expense_category_id' => 'nullable|exists:expense_categories,id',
            'supplier_id' => 'nullable|exists:suppliers,id',
            'reference_number' => 'nullable|string|max:255',
            'description' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0',
            'tax_amount' => 'nullable|numeric|min:0',
            'expense_date' => 'required|date',
            'payment_method' => 'nullable|string|max:30',
            'notes' => 'nullable|string',
        ]);

        $validated['hotel_id'] = session('hotel_id');
        $validated['total_amount'] = ($validated['amount'] ?? 0) + ($validated['tax_amount'] ?? 0);
        $validated['status'] = 'pending';
        $validated['created_by'] = auth()->id();

        Expense::create($validated);

        return redirect()->route('expenses.index')->with('success', 'Expense created.');
    }

    public function show(Expense $expense)
    {
        $expense->load('category', 'supplier', 'approvedBy', 'createdBy');

        return Inertia::render('Expenses/Show', ['expense' => $expense]);
    }

    public function edit(Expense $expense)
    {
        return Inertia::render('Expenses/Edit', [
            'expense' => $expense,
            'categories' => ExpenseCategory::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
            'suppliers' => Supplier::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function update(Request $request, Expense $expense)
    {
        $validated = $request->validate([
            'expense_category_id' => 'nullable|exists:expense_categories,id',
            'supplier_id' => 'nullable|exists:suppliers,id',
            'reference_number' => 'nullable|string|max:255',
            'description' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0',
            'tax_amount' => 'nullable|numeric|min:0',
            'expense_date' => 'required|date',
            'payment_method' => 'nullable|string|max:30',
            'notes' => 'nullable|string',
        ]);

        $validated['total_amount'] = ($validated['amount'] ?? 0) + ($validated['tax_amount'] ?? 0);
        $expense->update($validated);

        return redirect()->route('expenses.index')->with('success', 'Expense updated.');
    }

    public function approve(Expense $expense)
    {
        $expense->update([
            'status' => 'approved',
            'approved_by' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Expense approved.');
    }

    public function reject(Expense $expense)
    {
        $expense->update(['status' => 'rejected']);

        return redirect()->back()->with('success', 'Expense rejected.');
    }

    public function destroy(Expense $expense)
    {
        $expense->delete();

        return redirect()->route('expenses.index')->with('success', 'Expense deleted.');
    }
}
