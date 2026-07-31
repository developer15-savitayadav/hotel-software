<?php

namespace App\Http\Controllers;

use App\Models\InventoryItem;
use App\Models\StockMovement;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        $items = InventoryItem::with('supplier')
            ->where('hotel_id', session('hotel_id'))
            ->when($request->search, fn ($q, $s) => $q->where('name', 'like', "%{$s}%")->orWhere('sku', 'like', "%{$s}%"))
            ->latest()
            ->paginate(20);

        return Inertia::render('Inventory/Index', ['items' => $items]);
    }

    public function create()
    {
        return Inertia::render('Inventory/Create', [
            'suppliers' => Supplier::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'supplier_id' => 'nullable|exists:suppliers,id',
            'name' => 'required|string|max:255',
            'sku' => 'nullable|string|max:100',
            'category' => 'nullable|string|max:100',
            'description' => 'nullable|string',
            'unit' => 'nullable|string|max:50',
            'cost_price' => 'nullable|numeric|min:0',
            'current_stock' => 'nullable|integer|min:0',
            'minimum_stock' => 'nullable|integer|min:0',
            'maximum_stock' => 'nullable|integer|min:0',
            'reorder_point' => 'nullable|integer|min:0',
        ]);

        $validated['hotel_id'] = session('hotel_id');
        InventoryItem::create($validated);

        return redirect()->route('inventory.index')->with('success', 'Inventory item created.');
    }

    public function show(InventoryItem $inventoryItem)
    {
        $inventoryItem->load(['supplier', 'stockMovements' => fn ($q) => $q->latest()->limit(50)]);

        return Inertia::render('Inventory/Show', ['item' => $inventoryItem]);
    }

    public function edit(InventoryItem $inventoryItem)
    {
        return Inertia::render('Inventory/Edit', [
            'item' => $inventoryItem,
            'suppliers' => Supplier::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function update(Request $request, InventoryItem $inventoryItem)
    {
        $validated = $request->validate([
            'supplier_id' => 'nullable|exists:suppliers,id',
            'name' => 'required|string|max:255',
            'sku' => 'nullable|string|max:100',
            'category' => 'nullable|string|max:100',
            'description' => 'nullable|string',
            'unit' => 'nullable|string|max:50',
            'cost_price' => 'nullable|numeric|min:0',
            'minimum_stock' => 'nullable|integer|min:0',
            'maximum_stock' => 'nullable|integer|min:0',
            'reorder_point' => 'nullable|integer|min:0',
        ]);

        $inventoryItem->update($validated);

        return redirect()->route('inventory.index')->with('success', 'Inventory item updated.');
    }

    public function destroy(InventoryItem $inventoryItem)
    {
        $inventoryItem->delete();

        return redirect()->route('inventory.index')->with('success', 'Inventory item deleted.');
    }

    public function addStock(Request $request, InventoryItem $inventoryItem)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
            'unit_price' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        StockMovement::create([
            'hotel_id' => session('hotel_id'),
            'inventory_item_id' => $inventoryItem->id,
            'type' => 'in',
            'quantity' => $validated['quantity'],
            'unit_price' => $validated['unit_price'] ?? null,
            'total_cost' => ($validated['unit_price'] ?? 0) * $validated['quantity'],
            'notes' => $validated['notes'] ?? null,
            'created_by' => auth()->id(),
        ]);

        $inventoryItem->increment('current_stock', $validated['quantity']);

        return redirect()->back()->with('success', 'Stock added.');
    }

    public function removeStock(Request $request, InventoryItem $inventoryItem)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
            'notes' => 'nullable|string',
        ]);

        StockMovement::create([
            'hotel_id' => session('hotel_id'),
            'inventory_item_id' => $inventoryItem->id,
            'type' => 'out',
            'quantity' => $validated['quantity'],
            'notes' => $validated['notes'] ?? null,
            'created_by' => auth()->id(),
        ]);

        $inventoryItem->decrement('current_stock', $validated['quantity']);

        return redirect()->back()->with('success', 'Stock removed.');
    }

    public function lowStock()
    {
        $items = InventoryItem::where('hotel_id', session('hotel_id'))
            ->whereColumn('current_stock', '<=', 'reorder_point')
            ->with('supplier')
            ->get();

        return Inertia::render('Inventory/LowStock', ['items' => $items]);
    }
}
