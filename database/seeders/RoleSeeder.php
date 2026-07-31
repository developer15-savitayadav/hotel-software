<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $allPermissions = Permission::all();

        $superAdmin = Role::create([
            'name' => 'Super Admin',
            'slug' => 'super-admin',
            'description' => 'Full system access with all permissions',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $superAdmin->syncPermissions($allPermissions);

        $hotelManager = Role::create([
            'name' => 'Hotel Manager',
            'slug' => 'hotel-manager',
            'description' => 'Full hotel management access',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $hotelManager->syncPermissions($allPermissions->filter(fn ($p) => !in_array($p->name, [
            'hotels.create', 'hotels.delete', 'roles.delete',
        ])));

        $receptionist = Role::create([
            'name' => 'Receptionist',
            'slug' => 'receptionist',
            'description' => 'Front desk operations',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $receptionist->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'bookings.view', 'bookings.create', 'bookings.update', 'bookings.check-in', 'bookings.check-out',
            'guests.view', 'guests.create', 'guests.update',
            'rooms.view', 'rooms.update-status', 'room_types.view',
            'payments.view', 'payments.create', 'payments.receipt',
            'invoices.view', 'invoices.create',
            'folios.view',
            'housekeeping.view',
            'staff_attendance.view',
            'reviews.view', 'reviews.reply',
            'food_orders.view', 'food_orders.create',
            'laundry.view', 'laundry.manage',
            'lost_found.view', 'lost_found.manage',
        ])));

        $accountant = Role::create([
            'name' => 'Accountant',
            'slug' => 'accountant',
            'description' => 'Financial management',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $accountant->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'payments.view', 'payments.create', 'payments.refund', 'payments.receipt',
            'invoices.view', 'invoices.create', 'invoices.send', 'invoices.mark-paid',
            'expenses.view', 'expenses.create', 'expenses.approve',
            'reports.view', 'reports.revenue', 'reports.financial', 'reports.export',
            'suppliers.view', 'suppliers.create', 'suppliers.update',
            'purchase_orders.view', 'purchase_orders.approve',
            'inventory.view',
        ])));

        $housekeeping = Role::create([
            'name' => 'Housekeeping',
            'slug' => 'housekeeping',
            'description' => 'Housekeeping staff',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $housekeeping->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'housekeeping.view', 'housekeeping.manage', 'housekeeping.dashboard',
            'rooms.view', 'rooms.update-status',
            'maintenance.view', 'maintenance.update',
            'laundry.view', 'laundry.manage',
        ])));

        $laundryStaff = Role::create([
            'name' => 'Laundry Staff',
            'slug' => 'laundry-staff',
            'description' => 'Laundry operations',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $laundryStaff->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'laundry.view', 'laundry.manage', 'laundry.items-manage',
        ])));

        $kitchenStaff = Role::create([
            'name' => 'Kitchen Staff',
            'slug' => 'kitchen-staff',
            'description' => 'Kitchen and restaurant operations',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $kitchenStaff->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'restaurant.view', 'restaurant.manage',
            'food_categories.view', 'food_categories.manage',
            'food_menu.view', 'food_menu.create', 'food_menu.update',
            'food_orders.view', 'food_orders.update', 'food_orders.kitchen',
        ])));

        $banquetManager = Role::create([
            'name' => 'Banquet Manager',
            'slug' => 'banquet-manager',
            'description' => 'Banquet and event management',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $banquetManager->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'banquet.view', 'banquet.manage', 'banquet.bookings',
            'equipment_rentals.view', 'equipment_rentals.manage',
        ])));

        $inventoryManager = Role::create([
            'name' => 'Inventory Manager',
            'slug' => 'inventory-manager',
            'description' => 'Inventory and procurement management',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $inventoryManager->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'inventory.view', 'inventory.create', 'inventory.update', 'inventory.delete', 'inventory.adjust-stock',
            'purchase_orders.view', 'purchase_orders.create', 'purchase_orders.update', 'purchase_orders.approve',
            'suppliers.view', 'suppliers.create', 'suppliers.update',
            'expenses.view', 'expenses.create',
        ])));

        $spaManager = Role::create([
            'name' => 'Spa Manager',
            'slug' => 'spa-manager',
            'description' => 'Spa and wellness management',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $spaManager->syncPermissions($allPermissions->filter(fn ($p) => in_array($p->name, [
            'spa.view', 'spa.manage', 'spa.bookings',
            'activities.view', 'activities.manage', 'activities.bookings',
        ])));

        $guest = Role::create([
            'name' => 'Guest',
            'slug' => 'guest',
            'description' => 'Hotel guest access',
            'guard_name' => 'web',
            'is_system' => true,
        ]);
        $guest->syncPermissions([]);
    }
}
