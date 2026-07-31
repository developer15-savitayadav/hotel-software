<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            'hotels' => [
                'hotels.view', 'hotels.create', 'hotels.update', 'hotels.delete',
                'hotels.manage-settings', 'hotels.assign-staff',
            ],
            'buildings' => [
                'buildings.view', 'buildings.create', 'buildings.update', 'buildings.delete',
            ],
            'floors' => [
                'floors.view', 'floors.create', 'floors.update', 'floors.delete',
            ],
            'rooms' => [
                'rooms.view', 'rooms.create', 'rooms.update', 'rooms.delete',
                'rooms.update-status', 'rooms.manage-images',
            ],
            'room_types' => [
                'room_types.view', 'room_types.create', 'room_types.update', 'room_types.delete',
            ],
            'beds' => [
                'beds.view', 'beds.create', 'beds.update', 'beds.delete',
            ],
            'rate_plans' => [
                'rate_plans.view', 'rate_plans.create', 'rate_plans.update', 'rate_plans.delete',
            ],
            'bookings' => [
                'bookings.view', 'bookings.create', 'bookings.update', 'bookings.cancel',
                'bookings.check-in', 'bookings.check-out',
            ],
            'guests' => [
                'guests.view', 'guests.create', 'guests.update', 'guests.delete',
                'guests.manage-blacklist', 'guests.manage-vip',
            ],
            'folios' => [
                'folios.view', 'folios.create', 'folios.update', 'folios.close',
            ],
            'invoices' => [
                'invoices.view', 'invoices.create', 'invoices.update', 'invoices.send',
                'invoices.mark-paid', 'invoices.delete',
            ],
            'payments' => [
                'payments.view', 'payments.create', 'payments.refund', 'payments.receipt',
            ],
            'staff' => [
                'staff.view', 'staff.create', 'staff.update', 'staff.delete', 'staff.toggle-status',
            ],
            'staff_attendance' => [
                'staff_attendance.view', 'staff_attendance.manage', 'staff_attendance.bulk',
            ],
            'staff_leaves' => [
                'staff_leaves.view', 'staff_leaves.manage', 'staff_leaves.approve',
            ],
            'housekeeping' => [
                'housekeeping.view', 'housekeeping.manage', 'housekeeping.dashboard',
            ],
            'maintenance' => [
                'maintenance.view', 'maintenance.create', 'maintenance.update', 'maintenance.assign',
            ],
            'laundry' => [
                'laundry.view', 'laundry.manage', 'laundry.items-manage',
            ],
            'restaurant' => [
                'restaurant.view', 'restaurant.manage',
            ],
            'food_categories' => [
                'food_categories.view', 'food_categories.manage',
            ],
            'food_menu' => [
                'food_menu.view', 'food_menu.create', 'food_menu.update', 'food_menu.delete',
            ],
            'food_orders' => [
                'food_orders.view', 'food_orders.create', 'food_orders.update', 'food_orders.kitchen',
            ],
            'spa' => [
                'spa.view', 'spa.manage', 'spa.bookings',
            ],
            'activities' => [
                'activities.view', 'activities.manage', 'activities.bookings',
            ],
            'banquet' => [
                'banquet.view', 'banquet.manage', 'banquet.bookings',
            ],
            'equipment_rentals' => [
                'equipment_rentals.view', 'equipment_rentals.manage',
            ],
            'suppliers' => [
                'suppliers.view', 'suppliers.create', 'suppliers.update', 'suppliers.delete',
            ],
            'inventory' => [
                'inventory.view', 'inventory.create', 'inventory.update', 'inventory.delete',
                'inventory.adjust-stock',
            ],
            'purchase_orders' => [
                'purchase_orders.view', 'purchase_orders.create', 'purchase_orders.update', 'purchase_orders.approve',
            ],
            'expenses' => [
                'expenses.view', 'expenses.create', 'expenses.approve', 'expenses.delete',
            ],
            'reviews' => [
                'reviews.view', 'reviews.manage', 'reviews.reply',
            ],
            'notifications' => [
                'notifications.view', 'notifications.manage', 'notifications.send',
            ],
            'coupons' => [
                'coupons.view', 'coupons.create', 'coupons.update', 'coupons.delete',
            ],
            'loyalty' => [
                'loyalty.view', 'loyalty.manage-tiers', 'loyalty.manage-transactions',
            ],
            'corporate_accounts' => [
                'corporate_accounts.view', 'corporate_accounts.create', 'corporate_accounts.update', 'corporate_accounts.delete',
            ],
            'travel_agents' => [
                'travel_agents.view', 'travel_agents.create', 'travel_agents.update', 'travel_agents.delete',
            ],
            'lost_found' => [
                'lost_found.view', 'lost_found.manage',
            ],
            'reports' => [
                'reports.view', 'reports.occupancy', 'reports.revenue', 'reports.guests',
                'reports.financial', 'reports.export',
            ],
            'settings' => [
                'settings.view', 'settings.update',
            ],
            'roles' => [
                'roles.view', 'roles.create', 'roles.update', 'roles.delete',
            ],
            'audit' => [
                'audit.view',
            ],
        ];

        foreach ($permissions as $module => $perms) {
            foreach ($perms as $name) {
                Permission::create([
                    'name' => $name,
                    'guard_name' => 'web',
                    'module' => $module,
                ]);
            }
        }
    }
}
