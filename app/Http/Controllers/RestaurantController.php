<?php

namespace App\Http\Controllers;

use App\Models\FoodCategory;
use App\Models\FoodMenuItem;
use App\Models\FoodOrder;
use App\Models\FoodOrderItem;
use App\Models\Restaurant;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RestaurantController extends Controller
{
    public function categories()
    {
        return Inertia::render('Restaurant/Categories', [
            'categories' => FoodCategory::where('hotel_id', session('hotel_id'))->latest()->get(),
        ]);
    }

    public function storeCategory(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:food_categories,slug',
        ]);

        $validated['hotel_id'] = session('hotel_id');

        FoodCategory::create($validated);

        return back();
    }

    public function updateCategory(Request $request, FoodCategory $category)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|required|string|max:255|unique:food_categories,slug,' . $category->id,
        ]);

        $category->update($validated);

        return back();
    }

    public function destroyCategory(FoodCategory $category)
    {
        $category->delete();

        return back();
    }

    public function menuItems()
    {
        return Inertia::render('Restaurant/Menu', [
            'menuItems' => FoodMenuItem::with('foodCategory')
                ->where('hotel_id', session('hotel_id'))
                ->latest()
                ->get(),
            'categories' => FoodCategory::where('hotel_id', session('hotel_id'))->where('is_active', true)->get(),
        ]);
    }

    public function storeMenuItem(Request $request)
    {
        $validated = $request->validate([
            'food_category_id' => 'required|exists:food_categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'price' => 'required|numeric|min:0',
            'cost_price' => 'nullable|numeric|min:0',
            'image' => 'nullable|string|max:500',
            'is_vegetarian' => 'nullable|boolean',
            'is_vegan' => 'nullable|boolean',
            'is_gluten_free' => 'nullable|boolean',
            'preparation_time' => 'nullable|integer|min:0',
            'is_available' => 'nullable|boolean',
            'is_active' => 'nullable|boolean',
        ]);

        $validated['hotel_id'] = session('hotel_id');

        FoodMenuItem::create($validated);

        return back();
    }

    public function updateMenuItem(Request $request, FoodMenuItem $item)
    {
        $validated = $request->validate([
            'food_category_id' => 'sometimes|exists:food_categories,id',
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'price' => 'sometimes|required|numeric|min:0',
            'cost_price' => 'nullable|numeric|min:0',
            'image' => 'nullable|string|max:500',
            'is_vegetarian' => 'nullable|boolean',
            'is_vegan' => 'nullable|boolean',
            'is_gluten_free' => 'nullable|boolean',
            'preparation_time' => 'nullable|integer|min:0',
            'is_available' => 'nullable|boolean',
            'is_active' => 'nullable|boolean',
        ]);

        $item->update($validated);

        return back();
    }

    public function destroyMenuItem(FoodMenuItem $item)
    {
        $item->delete();

        return back();
    }

    public function orders()
    {
        $query = FoodOrder::with(['restaurant', 'guest'])
            ->where('hotel_id', session('hotel_id'));

        if (request('status')) {
            $query->where('status', request('status'));
        }

        return Inertia::render('Restaurant/Orders', [
            'orders' => $query->latest()->paginate(20)->withQueryString(),
        ]);
    }

    public function storeOrder(Request $request)
    {
        $validated = $request->validate([
            'restaurant_id' => 'required|exists:restaurants,id',
            'reservation_id' => 'nullable|exists:reservations,id',
            'guest_id' => 'nullable|exists:guests,id',
            'folio_id' => 'nullable|exists:folios,id',
            'order_type' => 'required|in:dine_in,takeaway,room_service',
            'special_instructions' => 'nullable|string|max:1000',
            'notes' => 'nullable|string|max:1000',
            'items' => 'required|array|min:1',
            'items.*.food_menu_item_id' => 'required|exists:food_menu_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
            'items.*.special_instructions' => 'nullable|string|max:500',
        ]);

        $hotelId = session('hotel_id');
        $subtotal = 0;

        foreach ($validated['items'] as $item) {
            $subtotal += $item['unit_price'] * $item['quantity'];
        }

        $taxRate = 0.1;
        $taxAmount = round($subtotal * $taxRate, 2);
        $totalAmount = $subtotal + $taxAmount;

        $order = FoodOrder::create([
            'hotel_id' => $hotelId,
            'order_number' => 'FO-' . strtoupper(uniqid()),
            'restaurant_id' => $validated['restaurant_id'],
            'reservation_id' => $validated['reservation_id'] ?? null,
            'guest_id' => $validated['guest_id'] ?? null,
            'folio_id' => $validated['folio_id'] ?? null,
            'order_type' => $validated['order_type'],
            'status' => 'pending',
            'subtotal' => $subtotal,
            'tax_amount' => $taxAmount,
            'total_amount' => $totalAmount,
            'special_instructions' => $validated['special_instructions'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'created_by' => auth()->id(),
        ]);

        foreach ($validated['items'] as $item) {
            FoodOrderItem::create([
                'hotel_id' => $hotelId,
                'food_order_id' => $order->id,
                'food_menu_item_id' => $item['food_menu_item_id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'total_price' => $item['unit_price'] * $item['quantity'],
                'special_instructions' => $item['special_instructions'] ?? null,
            ]);
        }

        return back();
    }

    public function updateOrderStatus(Request $request, FoodOrder $order)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,in_progress,ready,served,completed,cancelled',
        ]);

        $order->update($validated);

        return back();
    }

    public function kitchenDisplay()
    {
        $hotelId = session('hotel_id');

        $orders = FoodOrder::with(['restaurant', 'foodOrderItems.foodMenuItem'])
            ->where('hotel_id', $hotelId)
            ->whereIn('status', ['pending', 'in_progress'])
            ->latest()
            ->get()
            ->groupBy('restaurant_id');

        $restaurants = Restaurant::where('hotel_id', $hotelId)->where('is_active', true)->get();

        return Inertia::render('Restaurant/Kitchen', [
            'orders' => $orders,
            'restaurants' => $restaurants,
        ]);
    }
}
