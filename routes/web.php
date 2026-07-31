<?php

use App\Http\Controllers\AuditLogController;
use App\Http\Controllers\BanquetController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\CouponController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\GuestController;
use App\Http\Controllers\HotelController;
use App\Http\Controllers\HousekeepingController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\LaundryController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\RestaurantController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\RoomTypeController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\StaffAttendanceController;
use App\Http\Controllers\StaffController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\StaffLeaveController;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\SupplierController;
use Illuminate\Support\Facades\Route;

// Home
Route::get('/', [PublicController::class, 'home'])->name('home');

// Public pages
Route::prefix('public')->name('public.')->group(function () {
    Route::get('/hotels', [PublicController::class, 'hotels'])->name('hotels');
    Route::get('/hotels/{hotel}', [PublicController::class, 'hotelDetail'])->name('hotel-detail');
    Route::get('/rooms', [PublicController::class, 'rooms'])->name('rooms');
    Route::get('/destinations', [PublicController::class, 'destinations'])->name('destinations');
    Route::get('/facilities', [PublicController::class, 'facilities'])->name('facilities');
    Route::get('/experiences', [PublicController::class, 'experiences'])->name('experiences');
    Route::get('/offers', [PublicController::class, 'offers'])->name('offers');
    Route::get('/about', [PublicController::class, 'about'])->name('about');
    Route::get('/blog', [PublicController::class, 'blog'])->name('blog');
    Route::get('/blog/{slug}', [PublicController::class, 'blogDetail'])->name('blog-detail');
    Route::get('/contact', [PublicController::class, 'contact'])->name('contact');
    Route::get('/faq', [PublicController::class, 'faq'])->name('faq');
    Route::get('/privacy-policy', [PublicController::class, 'privacyPolicy'])->name('privacy');
    Route::get('/terms-conditions', [PublicController::class, 'termsConditions'])->name('terms');
    Route::get('/search-rooms', [PublicController::class, 'searchRooms'])->name('search-rooms');
    Route::get('/booking-form', [PublicController::class, 'bookingForm'])->name('booking-form');
    Route::post('/booking-form', [PublicController::class, 'storeBooking'])->name('booking-form.store');
});

// Guest authenticated routes (user-facing)
Route::middleware(['auth', 'verified'])->prefix('user')->name('user.')->group(function () {
    Route::get('/dashboard', [PublicController::class, 'guestDashboard'])->name('dashboard');
    Route::get('/bookings', [PublicController::class, 'bookingHistory'])->name('bookings');
    Route::get('/wishlist', [PublicController::class, 'wishlist'])->name('wishlist');
    Route::get('/checkout', [PublicController::class, 'checkout'])->name('checkout');
    Route::get('/confirmation', [PublicController::class, 'bookingConfirmation'])->name('confirmation');
    Route::get('/check-in/{reservation}', [PublicController::class, 'onlineCheckIn'])->name('check-in');
    Route::get('/check-out/{reservation}', [PublicController::class, 'onlineCheckOut'])->name('check-out');
    Route::get('/payment-success', [PublicController::class, 'paymentSuccess'])->name('payment-success');
    Route::get('/payment-failed', [PublicController::class, 'paymentFailed'])->name('payment-failed');
    Route::get('/invoice/{reservation}', [PublicController::class, 'guestInvoice'])->name('invoice');
    Route::post('/check-in/{reservation}', [PublicController::class, 'submitCheckIn'])->name('check-in.submit');
    Route::post('/check-out/{reservation}', [PublicController::class, 'submitCheckOut'])->name('check-out.submit');
    Route::post('/bookings/{reservation}/cancel', [PublicController::class, 'cancelBooking'])->name('bookings.cancel');
});

Route::middleware(['auth', 'verified'])->prefix('user')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::put('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password');
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar'])->name('profile.avatar');
    Route::put('/profile/notifications', [ProfileController::class, 'updateNotifications'])->name('profile.notifications');
    Route::put('/profile/travel', [ProfileController::class, 'updateTravelPreferences'])->name('profile.travel');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/select-hotel', [HotelController::class, 'showSelectHotel'])->name('select-hotel-page');
    Route::post('/select-hotel/{hotel}', [HotelController::class, 'selectHotel'])->name('select-hotel');
});

Route::middleware(['auth', 'verified', 'admin.access'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
});

Route::middleware(['auth', 'verified', 'super.admin'])->prefix('admin')->group(function () {
    Route::resource('hotels', HotelController::class);
    Route::post('hotels/{hotel}/images', [HotelController::class, 'uploadImages'])->name('hotels.images');
    Route::delete('hotels/{hotel}/images/{image}', [HotelController::class, 'deleteImage'])->name('hotels.images.delete');
    Route::post('hotels/{hotel}/assign-manager', [HotelController::class, 'assignManager'])->name('hotels.assign-manager');
    Route::delete('hotels/{hotel}/remove-manager/{user}', [HotelController::class, 'removeManager'])->name('hotels.remove-manager');
    Route::get('hotels/{hotel}/settings', [HotelController::class, 'settings'])->name('hotels.settings');
    Route::put('hotels/{hotel}/settings', [HotelController::class, 'updateSettings'])->name('hotels.settings.update');

    Route::resource('roles', RoleController::class);
    Route::get('permissions', [RoleController::class, 'permissions'])->name('permissions.index');

    Route::resource('users', UserController::class);
});

Route::middleware(['auth', 'verified', 'ensure.hotel'])->group(function () {

    // ---- Room Types ----
    Route::middleware('has.any.permission:room_types.view|room_types.create|room_types.update|room_types.delete')->group(function () {
        Route::resource('room-types', RoomTypeController::class)->except('show');
        Route::post('room-types/{roomType}/toggle-status', [RoomTypeController::class, 'toggleStatus'])->name('room-types.toggle-status');
    });

    // ---- Rooms ----
    Route::middleware('has.any.permission:rooms.view|rooms.create|rooms.update|rooms.delete')->group(function () {
        Route::resource('rooms', RoomController::class);
        Route::post('rooms/{room}/status', [RoomController::class, 'updateStatus'])->name('rooms.update-status');
        Route::post('rooms/{room}/images', [RoomController::class, 'uploadImages'])->name('rooms.images');
        Route::delete('rooms/{room}/images/{image}', [RoomController::class, 'deleteImage'])->name('rooms.images.delete');
        Route::get('rooms-availability', [RoomController::class, 'availability'])->name('rooms.availability');
    });

    // ---- Guests ----
    Route::middleware('has.any.permission:guests.view|guests.create|guests.update|guests.delete')->group(function () {
        Route::resource('guests', GuestController::class);
        Route::post('guests/{guest}/toggle-blacklist', [GuestController::class, 'toggleBlacklist'])->name('guests.toggle-blacklist');
        Route::post('guests/{guest}/toggle-vip', [GuestController::class, 'toggleVip'])->name('guests.toggle-vip');
    });

    // ---- Bookings ----
    Route::middleware('has.any.permission:bookings.view|bookings.create|bookings.update|bookings.delete')->group(function () {
        Route::resource('bookings', BookingController::class);
        Route::post('bookings/{booking}/cancel', [BookingController::class, 'cancel'])->name('bookings.cancel');
        Route::get('bookings-calendar', [BookingController::class, 'calendar'])->name('bookings.calendar');
    });

    // ---- Staff ----
    Route::middleware('has.any.permission:staff.view|staff.create|staff.update|staff.delete')->group(function () {
        Route::get('staff', [StaffController::class, 'index'])->name('staff.index');
        Route::get('staff/create', [StaffController::class, 'create'])->name('staff.create');
        Route::post('staff', [StaffController::class, 'store'])->name('staff.store');
        Route::get('staff/{staff}', [StaffController::class, 'show'])->name('staff.show');
        Route::get('staff/{staff}/edit', [StaffController::class, 'edit'])->name('staff.edit');
        Route::put('staff/{staff}', [StaffController::class, 'update'])->name('staff.update');
        Route::delete('staff/{staff}', [StaffController::class, 'destroy'])->name('staff.destroy');
        Route::post('staff/{staff}/toggle-status', [StaffController::class, 'toggleStatus'])->name('staff.toggle-status');
    });

    // ---- Attendance ----
    Route::middleware('has.any.permission:staff_attendance.view|staff_attendance.create|staff_attendance.update|staff_attendance.delete')->group(function () {
        Route::get('attendance', [StaffAttendanceController::class, 'index'])->name('attendance.index');
        Route::post('attendance', [StaffAttendanceController::class, 'store'])->name('attendance.store');
        Route::put('attendance/{attendance}', [StaffAttendanceController::class, 'update'])->name('attendance.update');
        Route::delete('attendance/{attendance}', [StaffAttendanceController::class, 'destroy'])->name('attendance.destroy');
        Route::post('attendance/bulk', [StaffAttendanceController::class, 'bulkMark'])->name('attendance.bulk');
    });

    // ---- Leaves ----
    Route::middleware('has.any.permission:staff_leaves.view|staff_leaves.create|staff_leaves.update|staff_leaves.delete')->group(function () {
        Route::get('leaves', [StaffLeaveController::class, 'index'])->name('leaves.index');
        Route::post('leaves', [StaffLeaveController::class, 'store'])->name('leaves.store');
        Route::post('leaves/{leave}/approve', [StaffLeaveController::class, 'approve'])->name('leaves.approve');
        Route::post('leaves/{leave}/reject', [StaffLeaveController::class, 'reject'])->name('leaves.reject');
        Route::delete('leaves/{leave}', [StaffLeaveController::class, 'destroy'])->name('leaves.destroy');
    });

    // ---- Housekeeping ----
    Route::middleware('has.any.permission:housekeeping.view|housekeeping.create|housekeeping.update|housekeeping.delete')->group(function () {
        Route::get('housekeeping', [HousekeepingController::class, 'index'])->name('housekeeping.index');
        Route::post('housekeeping', [HousekeepingController::class, 'store'])->name('housekeeping.store');
        Route::put('housekeeping/{task}', [HousekeepingController::class, 'update'])->name('housekeeping.update');
        Route::delete('housekeeping/{task}', [HousekeepingController::class, 'destroy'])->name('housekeeping.destroy');
        Route::get('housekeeping-dashboard', [HousekeepingController::class, 'dashboard'])->name('housekeeping.dashboard');
    });

    // ---- Laundry ----
    Route::middleware('has.any.permission:laundry.view|laundry.create|laundry.update|laundry.delete')->group(function () {
        Route::get('laundry', [LaundryController::class, 'index'])->name('laundry.index');
        Route::get('laundry/create', [LaundryController::class, 'create'])->name('laundry.create');
        Route::post('laundry', [LaundryController::class, 'store'])->name('laundry.store');
        Route::get('laundry/{laundryOrder}', [LaundryController::class, 'show'])->name('laundry.show');
        Route::put('laundry/{laundryOrder}/status', [LaundryController::class, 'updateStatus'])->name('laundry.update-status');
        Route::get('laundry-items', [LaundryController::class, 'items'])->name('laundry.items');
        Route::post('laundry-items', [LaundryController::class, 'storeItem'])->name('laundry.items.store');
        Route::put('laundry-items/{item}', [LaundryController::class, 'updateItem'])->name('laundry.items.update');
        Route::delete('laundry-items/{item}', [LaundryController::class, 'destroyItem'])->name('laundry.items.destroy');
    });

    // ---- Restaurant & F&B ----
    Route::middleware('has.any.permission:restaurant.view|food_categories.view|food_menu.view|food_orders.view')->group(function () {
        Route::get('restaurant/categories', [RestaurantController::class, 'categories'])->name('restaurant.categories');
        Route::post('restaurant/categories', [RestaurantController::class, 'storeCategory'])->name('restaurant.categories.store');
        Route::put('restaurant/categories/{category}', [RestaurantController::class, 'updateCategory'])->name('restaurant.categories.update');
        Route::delete('restaurant/categories/{category}', [RestaurantController::class, 'destroyCategory'])->name('restaurant.categories.destroy');
        Route::get('restaurant/menu', [RestaurantController::class, 'menuItems'])->name('restaurant.menu');
        Route::post('restaurant/menu', [RestaurantController::class, 'storeMenuItem'])->name('restaurant.menu.store');
        Route::put('restaurant/menu/{item}', [RestaurantController::class, 'updateMenuItem'])->name('restaurant.menu.update');
        Route::delete('restaurant/menu/{item}', [RestaurantController::class, 'destroyMenuItem'])->name('restaurant.menu.destroy');
        Route::get('restaurant/orders', [RestaurantController::class, 'orders'])->name('restaurant.orders');
        Route::post('restaurant/orders', [RestaurantController::class, 'storeOrder'])->name('restaurant.orders.store');
        Route::put('restaurant/orders/{foodOrder}/status', [RestaurantController::class, 'updateOrderStatus'])->name('restaurant.orders.update-status');
        Route::get('kitchen', [RestaurantController::class, 'kitchenDisplay'])->name('restaurant.kitchen');
    });

    // ---- Banquet ----
    Route::middleware('has.any.permission:banquet.view|banquet.create|banquet.update|banquet.delete')->group(function () {
        Route::get('banquet/halls', [BanquetController::class, 'halls'])->name('banquet.halls');
        Route::post('banquet/halls', [BanquetController::class, 'storeHall'])->name('banquet.halls.store');
        Route::put('banquet/halls/{hall}', [BanquetController::class, 'updateHall'])->name('banquet.halls.update');
        Route::delete('banquet/halls/{hall}', [BanquetController::class, 'destroyHall'])->name('banquet.halls.destroy');
        Route::get('banquet/bookings', [BanquetController::class, 'bookings'])->name('banquet.bookings');
        Route::get('banquet/bookings/create', [BanquetController::class, 'createBooking'])->name('banquet.bookings.create');
        Route::post('banquet/bookings', [BanquetController::class, 'storeBooking'])->name('banquet.bookings.store');
        Route::get('banquet/bookings/{booking}', [BanquetController::class, 'showBooking'])->name('banquet.bookings.show');
        Route::put('banquet/bookings/{booking}/status', [BanquetController::class, 'updateBookingStatus'])->name('banquet.bookings.update-status');
        Route::post('banquet/bookings/{booking}/payment', [BanquetController::class, 'addPayment'])->name('banquet.bookings.payment');
        Route::get('banquet-calendar', [BanquetController::class, 'calendar'])->name('banquet.calendar');
    });

    // ---- Expenses ----
    Route::middleware('has.any.permission:expenses.view|expenses.create|expenses.update|expenses.delete')->group(function () {
        Route::get('expenses', [ExpenseController::class, 'index'])->name('expenses.index');
        Route::get('expenses/create', [ExpenseController::class, 'create'])->name('expenses.create');
        Route::post('expenses', [ExpenseController::class, 'store'])->name('expenses.store');
        Route::get('expenses/{expense}', [ExpenseController::class, 'show'])->name('expenses.show');
        Route::get('expenses/{expense}/edit', [ExpenseController::class, 'edit'])->name('expenses.edit');
        Route::put('expenses/{expense}', [ExpenseController::class, 'update'])->name('expenses.update');
        Route::post('expenses/{expense}/approve', [ExpenseController::class, 'approve'])->name('expenses.approve');
        Route::post('expenses/{expense}/reject', [ExpenseController::class, 'reject'])->name('expenses.reject');
        Route::delete('expenses/{expense}', [ExpenseController::class, 'destroy'])->name('expenses.destroy');
    });

    // ---- Suppliers ----
    Route::middleware('has.any.permission:suppliers.view|suppliers.create|suppliers.update|suppliers.delete')->group(function () {
        Route::resource('suppliers', SupplierController::class);
    });

    // ---- Inventory ----
    Route::middleware('has.any.permission:inventory.view|inventory.create|inventory.update|inventory.delete')->group(function () {
        Route::get('inventory', [InventoryController::class, 'index'])->name('inventory.index');
        Route::get('inventory/create', [InventoryController::class, 'create'])->name('inventory.create');
        Route::post('inventory', [InventoryController::class, 'store'])->name('inventory.store');
        Route::get('inventory/{inventoryItem}', [InventoryController::class, 'show'])->name('inventory.show');
        Route::get('inventory/{inventoryItem}/edit', [InventoryController::class, 'edit'])->name('inventory.edit');
        Route::put('inventory/{inventoryItem}', [InventoryController::class, 'update'])->name('inventory.update');
        Route::delete('inventory/{inventoryItem}', [InventoryController::class, 'destroy'])->name('inventory.destroy');
        Route::post('inventory/{inventoryItem}/add-stock', [InventoryController::class, 'addStock'])->name('inventory.add-stock');
        Route::post('inventory/{inventoryItem}/remove-stock', [InventoryController::class, 'removeStock'])->name('inventory.remove-stock');
        Route::get('inventory-low-stock', [InventoryController::class, 'lowStock'])->name('inventory.low-stock');
    });

    // ---- Payments ----
    Route::middleware('has.any.permission:payments.view|payments.create|payments.update|payments.delete')->group(function () {
        Route::get('payments', [PaymentController::class, 'index'])->name('payments.index');
        Route::get('payments/create', [PaymentController::class, 'create'])->name('payments.create');
        Route::post('payments', [PaymentController::class, 'store'])->name('payments.store');
        Route::get('payments/{payment}', [PaymentController::class, 'show'])->name('payments.show');
        Route::post('payments/{payment}/refund', [PaymentController::class, 'refund'])->name('payments.refund');
        Route::get('payments/{payment}/receipt', [PaymentController::class, 'receipt'])->name('payments.receipt');
    });

    // ---- Invoices ----
    Route::middleware('has.any.permission:invoices.view|invoices.create|invoices.update|invoices.delete')->group(function () {
        Route::get('invoices', [InvoiceController::class, 'index'])->name('invoices.index');
        Route::get('invoices/create', [InvoiceController::class, 'create'])->name('invoices.create');
        Route::post('invoices', [InvoiceController::class, 'store'])->name('invoices.store');
        Route::get('invoices/{invoice}', [InvoiceController::class, 'show'])->name('invoices.show');
        Route::get('invoices/{invoice}/edit', [InvoiceController::class, 'edit'])->name('invoices.edit');
        Route::put('invoices/{invoice}', [InvoiceController::class, 'update'])->name('invoices.update');
        Route::patch('invoices/{invoice}/status', [InvoiceController::class, 'updateStatus'])->name('invoices.update-status');
        Route::post('invoices/{invoice}/mark-paid', [InvoiceController::class, 'markPaid'])->name('invoices.mark-paid');
        Route::post('invoices/{invoice}/mark-overdue', [InvoiceController::class, 'markOverdue'])->name('invoices.mark-overdue');
        Route::delete('invoices/{invoice}', [InvoiceController::class, 'destroy'])->name('invoices.destroy');
    });

    // ---- Reviews ----
    Route::middleware('has.any.permission:reviews.view|reviews.create|reviews.update|reviews.delete')->group(function () {
        Route::get('reviews', [ReviewController::class, 'index'])->name('reviews.index');
        Route::post('reviews/{review}/approve', [ReviewController::class, 'approve'])->name('reviews.approve');
        Route::post('reviews/{review}/reject', [ReviewController::class, 'reject'])->name('reviews.reject');
        Route::post('reviews/{review}/reply', [ReviewController::class, 'reply'])->name('reviews.reply');
        Route::delete('reviews/{review}', [ReviewController::class, 'destroy'])->name('reviews.destroy');
    });

    // ---- Notifications ----
    Route::middleware('has.any.permission:notifications.view|notifications.create|notifications.update|notifications.delete')->group(function () {
        Route::get('notifications', [NotificationController::class, 'index'])->name('notifications.index');
        Route::post('notifications', [NotificationController::class, 'store'])->name('notifications.store');
        Route::post('notifications/{notification}/sent', [NotificationController::class, 'markAsSent'])->name('notifications.mark-sent');
        Route::post('notifications/{notification}/failed', [NotificationController::class, 'markAsFailed'])->name('notifications.mark-failed');
        Route::delete('notifications/{notification}', [NotificationController::class, 'destroy'])->name('notifications.destroy');
        Route::post('notifications/mark-all-read', [NotificationController::class, 'markAllRead'])->name('notifications.mark-all-read');
    });

    // ---- Coupons ----
    Route::middleware('has.any.permission:coupons.view|coupons.create|coupons.update|coupons.delete')->group(function () {
        Route::get('coupons', [CouponController::class, 'index'])->name('coupons.index');
        Route::post('coupons', [CouponController::class, 'store'])->name('coupons.store');
        Route::put('coupons/{coupon}', [CouponController::class, 'update'])->name('coupons.update');
        Route::post('coupons/{coupon}/toggle-status', [CouponController::class, 'toggleStatus'])->name('coupons.toggle-status');
        Route::delete('coupons/{coupon}', [CouponController::class, 'destroy'])->name('coupons.destroy');
        Route::post('coupons/validate', [CouponController::class, 'validateCode'])->name('coupons.validate');
    });

    // ---- Audit ----
    Route::middleware('has.any.permission:audit.view')->group(function () {
        Route::get('audit', [AuditLogController::class, 'index'])->name('audit.index');
        Route::get('audit/{auditLog}', [AuditLogController::class, 'show'])->name('audit.show');
    });

    // ---- Reports ----
    Route::middleware('has.any.permission:reports.view|reports.export')->group(function () {
        Route::get('reports', [ReportController::class, 'index'])->name('reports.index');
        Route::get('reports/occupancy', [ReportController::class, 'occupancy'])->name('reports.occupancy');
        Route::get('reports/revenue', [ReportController::class, 'revenue'])->name('reports.revenue');
        Route::get('reports/guests', [ReportController::class, 'guestReport'])->name('reports.guests');
        Route::get('reports/financial', [ReportController::class, 'financial'])->name('reports.financial');
        Route::get('reports/export', [ReportController::class, 'export'])->name('reports.export');
    });

    // ---- Settings ----
    Route::middleware('has.any.permission:settings.view|settings.update')->group(function () {
        Route::get('settings', [SettingsController::class, 'index'])->name('settings.index');
        Route::put('settings', [SettingsController::class, 'update'])->name('settings.update');
        Route::get('settings/{group}', [SettingsController::class, 'getGroup'])->name('settings.group');
        Route::put('settings/{group}/{key}', [SettingsController::class, 'set'])->name('settings.set');
    });
});

require __DIR__.'/auth.php';
