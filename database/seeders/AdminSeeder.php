<?php

namespace Database\Seeders;

use App\Models\Hotel;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::create([
            'name' => 'Super Admin',
            'email' => 'admin@hotel.com',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
            'is_active' => true,
        ]);

        $superAdminRole = Role::where('slug', 'super-admin')->first();
        if ($superAdminRole) {
            $admin->assignRole($superAdminRole);
        }

        $hotel = Hotel::create([
            'name' => 'Grand Resort & Spa',
            'slug' => 'grand-resort-spa',
            'description' => 'A luxury resort and spa destination',
            'contact_email' => 'info@grandresort.com',
            'contact_phone' => '+1-555-0100',
            'address_line_1' => '123 Resort Boulevard',
            'city' => 'Miami',
            'state' => 'Florida',
            'country' => 'USA',
            'zip_code' => '33101',
            'currency' => 'USD',
            'timezone' => 'America/New_York',
            'tax_rate' => 10,
            'tax_name' => 'Tax',
            'status' => 'active',
            'is_active' => true,
            'created_by' => $admin->id,
        ]);

        $admin->hotels()->attach($hotel->id, ['is_primary' => true]);
    }
}
