<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\Hotel;
use App\Models\ResortGroup;
use App\Models\Building;
use App\Models\Floor;
use App\Models\RoomType;
use App\Models\Room;
use App\Models\Bed;
use App\Models\RatePlan;
use App\Models\SeasonalPricing;
use App\Models\LoyaltyTier;
use App\Models\Guest;
use App\Models\GuestPreference;
use App\Models\CorporateAccount;
use App\Models\TravelAgent;
use App\Models\Restaurant;
use App\Models\RestaurantTable;
use App\Models\FoodCategory;
use App\Models\FoodMenuItem;
use App\Models\SpaService;
use App\Models\Activity;
use App\Models\BanquetHall;
use App\Models\Supplier;
use App\Models\InventoryItem;
use App\Models\ExpenseCategory;
use App\Models\Reservation;
use App\Models\ReservationRoom;
use App\Models\ReservationGuest;
use App\Models\Folio;
use App\Models\FolioItem;
use App\Models\GuestStay;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Payment;
use App\Models\Staff;
use App\Models\StaffShift;
use App\Models\StaffAttendance;
use App\Models\StaffLeave;
use App\Models\HousekeepingTask;
use App\Models\MaintenanceRequest;
use App\Models\FoodOrder;
use App\Models\FoodOrderItem;
use App\Models\SpaBooking;
use App\Models\ActivityBooking;
use App\Models\UserRole;
use App\Models\EquipmentRental;
use App\Models\EventBooking;
use App\Models\PurchaseOrder;
use App\Models\Expense;
use App\Models\LoyaltyTransaction;
use App\Models\EmailTemplate;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DataSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@hotel.com')->first();
        if (!$admin) {
            $admin = User::create([
                'name' => 'Super Admin',
                'email' => 'admin@hotel.com',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'is_active' => true,
            ]);
            $superAdminRole = Role::where('slug', 'super-admin')->first();
            if ($superAdminRole) {
                $admin->roles()->attach($superAdminRole);
            }
        }

        $existingHotels = Hotel::pluck('id')->toArray();
        if (empty($existingHotels)) {
            $hotel = Hotel::create([
                'name' => 'Grand Resort & Spa',
                'slug' => 'grand-resort-spa',
                'description' => 'A luxury resort and spa destination in Miami',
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
                'service_charge_rate' => 5,
                'status' => 'active',
                'is_active' => true,
                'created_by' => $admin->id,
            ]);
            $admin->hotels()->attach($hotel->id, ['is_primary' => true]);
        } else {
            $hotel = Hotel::find($existingHotels[0]);
        }

        $hotel2 = Hotel::firstOrCreate(
            ['slug' => 'sahyadri-mountain-resort'],
            [
                'name' => 'Sahyadri Mountain Resort',
                'description' => 'A serene mountain resort nestled in the Western Ghats',
                'contact_email' => 'info@sahyadri.com',
                'contact_phone' => '+91-20-2555-0200',
                'address_line_1' => '45 Hilltop Road, Lonavala',
                'city' => 'Lonavala',
                'state' => 'Maharashtra',
                'country' => 'India',
                'zip_code' => '410401',
                'currency' => 'INR',
                'timezone' => 'Asia/Kolkata',
                'tax_rate' => 18,
                'tax_name' => 'GST',
                'service_charge_rate' => 10,
                'status' => 'active',
                'is_active' => true,
                'created_by' => $admin->id,
            ]
        );
        if (!$admin->hotels->contains($hotel2->id)) {
            $admin->hotels()->attach($hotel2->id, ['is_primary' => false]);
        }

        $allHotels = [$hotel, $hotel2];

        $userNames = [
            ['Rahul Sharma', 'rahul@hotel.com'],
            ['Priya Patel', 'priya@hotel.com'],
            ['Amit Kumar', 'amit@hotel.com'],
            ['Neha Desai', 'neha@hotel.com'],
            ['Vikram Singh', 'vikram@hotel.com'],
        ];
        $staffUsers = [];
        foreach ($userNames as [$name, $email]) {
            $u = User::firstOrCreate(
                ['email' => $email],
                [
                    'name' => $name,
                    'password' => Hash::make('password'),
                    'email_verified_at' => now(),
                    'is_active' => true,
                ]
            );
            $staffUsers[] = $u;
        }

        $roles = Role::all();
        foreach ($allHotels as $h) {
            foreach ($staffUsers as $su) {
                $role = $roles->random();
                if (!$su->hotelRoles()->where('role_id', $role->id)->where('hotel_id', $h->id)->exists()) {
                    \App\Models\UserRole::create([
                        'user_id' => $su->id,
                        'role_id' => $role->id,
                        'hotel_id' => $h->id,
                    ]);
                }
                if (!$su->hotels->contains($h->id)) {
                    $su->hotels()->attach($h->id, ['is_primary' => false]);
                }
            }
        }

        $resortGroups = [
            ['name' => 'Heritage Hotels Group', 'slug' => 'heritage-hotels-group', 'description' => 'A collection of heritage properties across India', 'contact_email' => 'info@heritage.com', 'contact_phone' => '+91-11-2555-0100', 'website' => 'https://heritage.com', 'address' => '12 Connaught Place, New Delhi', 'is_active' => true],
            ['name' => 'Coastal Resorts International', 'slug' => 'coastal-resorts-intl', 'description' => 'Premium beachfront properties', 'contact_email' => 'info@coastal.com', 'contact_phone' => '+91-484-2555-0300', 'website' => 'https://coastal.com', 'address' => 'Marine Drive, Kochi', 'is_active' => true],
        ];
        foreach ($resortGroups as $rg) {
            ResortGroup::firstOrCreate(['slug' => $rg['slug']], $rg);
        }

        $buildings = [];
        $buildingNames = ['Main Tower', 'Garden Wing', 'Executive Block'];
        foreach ($allHotels as $h) {
            foreach (array_slice($buildingNames, 0, rand(2, 3)) as $i => $bName) {
                $buildings[] = Building::create([
                    'hotel_id' => $h->id,
                    'name' => $bName,
                    'description' => "The {$bName} of {$h->name}",
                    'total_floors' => rand(3, 6),
                    'construction_year' => rand(2005, 2022),
                    'sort_order' => $i,
                    'is_active' => true,
                ]);
            }
        }

        $floors = collect();
        foreach ($buildings as $b) {
            for ($f = 1; $f <= $b->total_floors; $f++) {
                $floors->push(Floor::create([
                    'hotel_id' => $b->hotel_id,
                    'building_id' => $b->id,
                    'name' => "Floor {$f}",
                    'floor_number' => $f,
                    'is_smoking' => $f === $b->total_floors,
                    'is_active' => true,
                ]));
            }
        }

        $roomTypeData = [
            ['name' => 'Standard Room', 'base_price' => 120, 'weekend_price' => 140, 'capacity' => 2, 'adult_count' => 2, 'children_count' => 1, 'bed_type' => 'Queen', 'room_size' => 300, 'amenities' => ['WiFi', 'TV', 'AC', 'Mini Bar']],
            ['name' => 'Deluxe Room', 'base_price' => 180, 'weekend_price' => 210, 'capacity' => 2, 'adult_count' => 2, 'children_count' => 1, 'bed_type' => 'King', 'room_size' => 400, 'amenities' => ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony']],
            ['name' => 'Premium Suite', 'base_price' => 280, 'weekend_price' => 320, 'capacity' => 3, 'adult_count' => 2, 'children_count' => 2, 'bed_type' => 'King', 'room_size' => 600, 'amenities' => ['WiFi', 'TV', 'AC', 'Mini Bar', 'Living Area', 'Jacuzzi']],
            ['name' => 'Royal Suite', 'base_price' => 450, 'weekend_price' => 500, 'capacity' => 4, 'adult_count' => 3, 'children_count' => 2, 'bed_type' => 'King', 'room_size' => 900, 'amenities' => ['WiFi', 'TV', 'AC', 'Mini Bar', 'Living Area', 'Jacuzzi', 'Private Dining', 'Butler Service']],
            ['name' => 'Family Room', 'base_price' => 220, 'weekend_price' => 260, 'capacity' => 4, 'adult_count' => 2, 'children_count' => 3, 'bed_type' => '2 Queens', 'room_size' => 500, 'amenities' => ['WiFi', 'TV', 'AC', 'Mini Bar', 'Kids Corner']],
        ];

        $roomTypes = collect();
        foreach ($allHotels as $h) {
            foreach ($roomTypeData as $rt) {
                $roomTypes->push(RoomType::create([
                    'hotel_id' => $h->id,
                    'name' => $rt['name'],
                    'base_price' => $rt['base_price'],
                    'weekend_price' => $rt['weekend_price'],
                    'capacity' => $rt['capacity'],
                    'adult_count' => $rt['adult_count'],
                    'children_count' => $rt['children_count'],
                    'bed_type' => $rt['bed_type'],
                    'room_size' => $rt['room_size'],
                    'amenities' => $rt['amenities'],
                    'is_active' => true,
                ]));
            }
        }

        $rooms = collect();
        $statuses = ['available', 'occupied', 'maintenance', 'available', 'available', 'occupied'];
        foreach ($allHotels as $h) {
            $hotelFloors = $floors->where('hotel_id', $h->id);
            $hotelRoomTypes = $roomTypes->where('hotel_id', $h->id);
            $roomCounter = 1;
            foreach ($hotelRoomTypes as $rt) {
                $count = rand(4, 8);
                for ($i = 0; $i < $count; $i++) {
                    $floor = $hotelFloors->random();
                    $roomNum = sprintf('%d%02d', $floor->floor_number, $roomCounter);
                    $roomCounter++;
                    $rooms->push(Room::create([
                        'hotel_id' => $h->id,
                        'building_id' => $floor->building_id,
                        'floor_id' => $floor->id,
                        'room_type_id' => $rt->id,
                        'room_number' => $roomNum,
                        'status' => $statuses[array_rand($statuses)],
                        'view_type' => ['City View', 'Garden View', 'Pool View', 'Mountain View', null][array_rand([0,1,2,3,4])],
                        'has_balcony' => (bool) rand(0, 1),
                        'is_accessible' => (bool) rand(0, 1),
                        'is_smoking' => false,
                        'facilities' => ['Safe', 'Iron', 'Hair Dryer'],
                        'is_active' => true,
                    ]));
                }
            }
        }

        foreach ($rooms as $r) {
            $bedCount = match($r->roomType->bed_type) {
                '2 Queens' => 2,
                'King' => 1,
                default => 1,
            };
            for ($b = 1; $b <= $bedCount; $b++) {
                Bed::create([
                    'hotel_id' => $r->hotel_id,
                    'room_id' => $r->id,
                    'bed_number' => "B{$b}",
                    'bed_type' => $r->roomType->bed_type === '2 Queens' ? 'Queen' : $r->roomType->bed_type,
                    'status' => $r->status === 'available' ? 'available' : 'occupied',
                ]);
            }
        }

        $ratePlanData = [
            ['name' => 'Rack Rate', 'code' => 'RACK', 'rate_multiplier' => 1.00, 'cancellation_policy' => 'flexible', 'cancellation_days' => 0, 'cancellation_fee' => 0, 'includes_breakfast' => false, 'is_refundable' => true, 'is_prepaid' => false],
            ['name' => 'Early Bird', 'code' => 'EARLY', 'rate_multiplier' => 0.85, 'cancellation_policy' => 'moderate', 'cancellation_days' => 14, 'cancellation_fee' => 50, 'includes_breakfast' => true, 'is_refundable' => true, 'is_prepaid' => true],
            ['name' => 'Corporate', 'code' => 'CORP', 'rate_multiplier' => 0.80, 'cancellation_policy' => 'flexible', 'cancellation_days' => 0, 'cancellation_fee' => 0, 'includes_breakfast' => true, 'is_refundable' => true, 'is_prepaid' => false],
            ['name' => 'Non-Refundable', 'code' => 'NONREF', 'rate_multiplier' => 0.75, 'cancellation_policy' => 'strict', 'cancellation_days' => 30, 'cancellation_fee' => 100, 'includes_breakfast' => false, 'is_refundable' => false, 'is_prepaid' => true],
        ];
        $ratePlans = collect();
        foreach ($allHotels as $h) {
            foreach ($ratePlanData as $rp) {
                $ratePlans->push(RatePlan::create([
                    'hotel_id' => $h->id,
                    'name' => $rp['name'],
                    'code' => $rp['code'],
                    'base_rate' => $h->currency === 'INR' ? 8000 : 150,
                    'rate_multiplier' => $rp['rate_multiplier'],
                    'cancellation_policy' => $rp['cancellation_policy'],
                    'cancellation_days' => $rp['cancellation_days'],
                    'cancellation_fee' => $rp['cancellation_fee'],
                    'includes_breakfast' => $rp['includes_breakfast'],
                    'is_refundable' => $rp['is_refundable'],
                    'is_prepaid' => $rp['is_prepaid'],
                    'is_active' => true,
                ]));
            }
        }

        foreach ($allHotels as $h) {
            $hotelRTs = $roomTypes->where('hotel_id', $h->id);
            if ($hotelRTs->isEmpty()) continue;
            SeasonalPricing::create([
                'hotel_id' => $h->id,
                'room_type_id' => $hotelRTs->first()->id,
                'name' => 'Peak Season',
                'start_date' => '2026-12-15',
                'end_date' => '2027-01-15',
                'price_multiplier' => 1.50,
                'priority' => 'high',
                'is_active' => true,
            ]);
            SeasonalPricing::create([
                'hotel_id' => $h->id,
                'room_type_id' => $hotelRTs->first()->id,
                'name' => 'Monsoon Discount',
                'start_date' => '2026-07-01',
                'end_date' => '2026-09-30',
                'price_multiplier' => 0.70,
                'priority' => 'normal',
                'is_active' => true,
            ]);
        }

        $loyaltyTiers = [];
        $tierData = [
            ['name' => 'Silver', 'slug' => 'silver', 'min_points' => 0, 'points_multiplier' => 1.00, 'benefits' => ['Late checkout', 'Welcome drink'], 'color' => '#C0C0C0'],
            ['name' => 'Gold', 'slug' => 'gold', 'min_points' => 5000, 'points_multiplier' => 1.50, 'benefits' => ['Room upgrade', 'Free breakfast', 'Late checkout'], 'color' => '#D4A853'],
            ['name' => 'Platinum', 'slug' => 'platinum', 'min_points' => 15000, 'points_multiplier' => 2.00, 'benefits' => ['Suite upgrade', 'Free breakfast', 'Spa credit', 'Airport transfer'], 'color' => '#1F4E79'],
        ];
        foreach ($allHotels as $h) {
            foreach ($tierData as $t) {
                $loyaltyTiers[] = LoyaltyTier::create([
                    'hotel_id' => $h->id,
                    'name' => $t['name'],
                    'slug' => $t['slug'] . '-' . $h->id,
                    'min_points' => $t['min_points'],
                    'points_multiplier' => $t['points_multiplier'],
                    'benefits' => $t['benefits'],
                    'color' => $t['color'],
                    'sort_order' => array_search($t, $tierData),
                    'is_active' => true,
                ]);
            }
        }

        $guestFirstNames = ['Raj', 'Priya', 'Amit', 'Sneha', 'Vijay', 'Anjali', 'Sanjay', 'Deepa', 'Rohit', 'Kavita', 'Arun', 'Meena', 'Suresh', 'Pooja', 'Manoj', 'Divya', 'Nikhil', 'Aarti', 'Gaurav', 'Nisha'];
        $guestLastNames = ['Sharma', 'Patel', 'Kumar', 'Desai', 'Singh', 'Nair', 'Kapoor', 'Reddy', 'Gupta', 'Joshi', 'Mishra', 'Iyer', 'Bose', 'Choudhary', 'Malhotra'];
        $guests = collect();
        foreach ($allHotels as $h) {
            for ($i = 0; $i < 20; $i++) {
                $fn = $guestFirstNames[array_rand($guestFirstNames)];
                $ln = $guestLastNames[array_rand($guestLastNames)];
                $g = Guest::create([
                    'hotel_id' => $h->id,
                    'first_name' => $fn,
                    'last_name' => $ln,
                    'email' => strtolower($fn . '.' . $ln . '@example.com'),
                    'phone' => '+91-' . rand(70000, 99999) . rand(10000, 99999),
                    'nationality' => ['Indian', 'American', 'British', 'German', 'Japanese'][array_rand([0,1,2,3,4])],
                    'gender' => rand(0, 1) ? 'male' : 'female',
                    'company_name' => rand(0, 1) ? ['TCS', 'Infosys', 'Wipro', 'Reliance', null][array_rand([0,1,2,3,4])] : null,
                    'id_type' => ['Passport', 'Aadhaar', 'Driving License'][array_rand([0,1,2])],
                    'id_number' => strtoupper(Str::random(8)),
                    'is_vip' => (bool) rand(0, 1),
                    'total_stays' => rand(1, 15),
                    'total_spent' => rand(500, 20000),
                    'loyalty_points' => rand(0, 20000),
                ]);
                $guests->push($g);

                GuestPreference::create([
                    'guest_id' => $g->id,
                    'preference_type' => 'room',
                    'preference_key' => 'bed_type',
                    'preference_value' => ['King', 'Queen', 'Twin'][array_rand([0,1,2])],
                ]);
                GuestPreference::create([
                    'guest_id' => $g->id,
                    'preference_type' => 'food',
                    'preference_key' => 'dietary',
                    'preference_value' => ['Vegetarian', 'Non-Vegetarian', 'Vegan', null][array_rand([0,1,2,3])],
                ]);
            }
        }

        $corporateAccounts = collect();
        $companies = [
            ['company_name' => 'Tata Consultancy Services', 'contact_person' => 'Rajesh Menon', 'credit_limit' => 500000],
            ['company_name' => 'Infosys Limited', 'contact_person' => 'Deepak Jain', 'credit_limit' => 300000],
            ['company_name' => 'Reliance Industries', 'contact_person' => 'Sanjay Gupta', 'credit_limit' => 750000],
        ];
        foreach ($allHotels as $h) {
            foreach ($companies as $c) {
                $corporateAccounts->push(CorporateAccount::create([
                    'hotel_id' => $h->id,
                    'company_name' => $c['company_name'],
                    'contact_person' => $c['contact_person'],
                    'contact_email' => strtolower(str_replace(' ', '', $c['company_name'])) . '@corp.com',
                    'contact_phone' => '+91-22-2555-0' . rand(100, 999),
                    'tax_id' => 'GSTIN' . strtoupper(Str::random(10)),
                    'credit_limit' => $c['credit_limit'],
                    'payment_terms_days' => 30,
                    'is_active' => true,
                ]));
            }
        }

        $travelAgents = [];
        $taNames = [
            ['name' => 'MakeMyTrip Corporate', 'contact_person' => 'Ankit Verma', 'commission_rate' => 12],
            ['name' => 'Goibibo Business', 'contact_person' => 'Shruti Rao', 'commission_rate' => 10],
        ];
        foreach ($allHotels as $h) {
            foreach ($taNames as $ta) {
                $travelAgents[] = TravelAgent::create([
                    'hotel_id' => $h->id,
                    'name' => $ta['name'],
                    'contact_person' => $ta['contact_person'],
                    'email' => strtolower(str_replace(' ', '', $ta['name'])) . '@travel.com',
                    'phone' => '+91-11-2555-0' . rand(100, 999),
                    'commission_rate' => $ta['commission_rate'],
                    'is_active' => true,
                ]);
            }
        }

        $restaurants = collect();
        $restData = [
            ['name' => 'The Grand Dining Hall', 'cuisine_type' => 'Multi-Cuisine', 'capacity' => 120, 'opening_time' => '07:00', 'closing_time' => '23:00', 'average_cost' => 2500],
            ['name' => 'Spice Garden', 'cuisine_type' => 'Indian', 'capacity' => 80, 'opening_time' => '11:00', 'closing_time' => '23:30', 'average_cost' => 1800],
        ];
        foreach ($allHotels as $h) {
            foreach ($restData as $r) {
                $rest = Restaurant::create([
                    'hotel_id' => $h->id,
                    'name' => $r['name'],
                    'description' => "Fine dining at {$r['name']}",
                    'cuisine_type' => $r['cuisine_type'],
                    'capacity' => $r['capacity'],
                    'opening_time' => $r['opening_time'],
                    'closing_time' => $r['closing_time'],
                    'average_cost' => $r['average_cost'],
                    'is_active' => true,
                ]);
                $restaurants->push($rest);

                for ($t = 1; $t <= rand(6, 10); $t++) {
                    RestaurantTable::create([
                        'restaurant_id' => $rest->id,
                        'table_number' => "T{$t}",
                        'seats' => [2, 4, 4, 6, 8][array_rand([0,1,2,3,4])],
                        'status' => 'available',
                        'is_active' => true,
                    ]);
                }
            }
        }

        $foodCategories = collect();
        $catNames = ['Appetizers', 'Main Course', 'Desserts', 'Beverages', 'Breakfast'];
        foreach ($allHotels as $h) {
            foreach ($catNames as $i => $cn) {
                $foodCategories->push(FoodCategory::create([
                    'hotel_id' => $h->id,
                    'name' => $cn,
                    'description' => "Our {$cn} menu",
                    'sort_order' => $i,
                    'is_active' => true,
                ]));
            }
        }

        $menuItems = collect();
        $menuItemData = [
            ['Appetizers' => [['name' => 'Paneer Tikka', 'price' => 350], ['name' => 'Spring Rolls', 'price' => 280], ['name' => 'Bruschetta', 'price' => 320]]],
            ['Main Course' => [['name' => 'Butter Chicken', 'price' => 480], ['name' => 'Palak Paneer', 'price' => 420], ['name' => 'Grilled Fish', 'price' => 550], ['name' => 'Biryani', 'price' => 450]]],
            ['Desserts' => [['name' => 'Gulab Jamun', 'price' => 180], ['name' => 'Chocolate Mousse', 'price' => 250], ['name' => 'Kulfi', 'price' => 150]]],
            ['Beverages' => [['name' => 'Fresh Lime Soda', 'price' => 120], ['name' => 'Mango Lassi', 'price' => 150], ['name' => 'Espresso', 'price' => 180]]],
            ['Breakfast' => [['name' => 'Masala Dosa', 'price' => 200], ['name' => 'Pancakes', 'price' => 250], ['name' => 'Omelette', 'price' => 180]]],
        ];
        foreach ($allHotels as $h) {
            $hotelCats = $foodCategories->where('hotel_id', $h->id);
            foreach ($menuItemData as $catItems) {
                foreach ($catItems as $catName => $items) {
                    $cat = $hotelCats->firstWhere('name', $catName);
                    if (!$cat) continue;
                    foreach ($items as $item) {
                        $menuItems->push(FoodMenuItem::create([
                            'hotel_id' => $h->id,
                            'food_category_id' => $cat->id,
                            'name' => $item['name'],
                            'price' => $h->currency === 'INR' ? $item['price'] : $item['price'] / 80,
                            'cost_price' => $item['price'] * 0.35,
                            'is_available' => true,
                            'is_vegetarian' => in_array($item['name'], ['Paneer Tikka', 'Palak Paneer', 'Spring Rolls', 'Bruschetta', 'Gulab Jamun', 'Kulfi', 'Fresh Lime Soda', 'Mango Lassi', 'Masala Dosa', 'Pancakes']),
                            'prep_time_minutes' => rand(10, 30),
                        ]));
                    }
                }
            }
        }

        $spaServices = collect();
        $spaData = [
            ['name' => 'Ayurvedic Massage', 'category' => 'Massage', 'duration_minutes' => 60, 'price' => 3000],
            ['name' => 'Deep Tissue Massage', 'category' => 'Massage', 'duration_minutes' => 90, 'price' => 4500],
            ['name' => 'Aromatherapy', 'category' => 'Therapy', 'duration_minutes' => 45, 'price' => 2500],
            ['name' => 'Body Scrub', 'category' => 'Body Treatment', 'duration_minutes' => 30, 'price' => 2000],
            ['name' => 'Facial Rejuvenation', 'category' => 'Facial', 'duration_minutes' => 60, 'price' => 3500],
            ['name' => 'Couples Spa Package', 'category' => 'Package', 'duration_minutes' => 120, 'price' => 8000],
        ];
        foreach ($allHotels as $h) {
            foreach ($spaData as $s) {
                $spaServices->push(SpaService::create([
                    'hotel_id' => $h->id,
                    'name' => $s['name'],
                    'category' => $s['category'],
                    'duration_minutes' => $s['duration_minutes'],
                    'price' => $h->currency === 'INR' ? $s['price'] : $s['price'] / 80,
                    'cost_price' => $s['price'] * 0.3,
                    'max_bookings_per_slot' => 2,
                    'is_active' => true,
                ]));
            }
        }

        $activities = collect();
        $activityData = [
            ['name' => 'Yoga Session', 'category' => 'Wellness', 'price' => 500, 'max_participants' => 20, 'duration_minutes' => 60, 'location' => 'Yoga Pavilion'],
            ['name' => 'Swimming Lessons', 'category' => 'Sports', 'price' => 1000, 'max_participants' => 8, 'duration_minutes' => 45, 'location' => 'Main Pool'],
            ['name' => 'Nature Trail Trek', 'category' => 'Adventure', 'price' => 1500, 'max_participants' => 15, 'duration_minutes' => 120, 'location' => 'Hotel Grounds'],
            ['name' => 'Cooking Class', 'category' => 'Culinary', 'price' => 2000, 'max_participants' => 10, 'duration_minutes' => 90, 'location' => 'Demo Kitchen'],
            ['name' => 'Cycling Tour', 'category' => 'Adventure', 'price' => 800, 'max_participants' => 12, 'duration_minutes' => 60, 'location' => 'Hotel Entrance'],
        ];
        foreach ($allHotels as $h) {
            foreach ($activityData as $a) {
                $activities->push(Activity::create([
                    'hotel_id' => $h->id,
                    'name' => $a['name'],
                    'category' => $a['category'],
                    'price' => $h->currency === 'INR' ? $a['price'] : $a['price'] / 80,
                    'max_participants' => $a['max_participants'],
                    'duration_minutes' => $a['duration_minutes'],
                    'location' => $a['location'],
                    'requires_equipment' => $a['category'] === 'Sports',
                    'is_active' => true,
                ]));
            }
        }

        $banquetHalls = collect();
        foreach ($allHotels as $h) {
            foreach (['Crystal Ballroom', 'Garden Pavilion'] as $bh) {
                $banquetHalls->push(BanquetHall::create([
                    'hotel_id' => $h->id,
                    'name' => $bh,
                    'description' => "Elegant event space at {$h->name}",
                    'capacity' => rand(100, 300),
                    'price_per_event' => $h->currency === 'INR' ? 150000 : 2000,
                    'facilities' => ['Stage', 'Sound System', 'Projector', 'AC'],
                    'is_active' => true,
                ]));
            }
        }

        $suppliers = collect();
        $supplierData = [
            ['name' => 'Fresh Farms Supply', 'contact_person' => 'Ramesh Patil', 'credit_limit' => 100000],
            ['name' => 'Hotel Linens Co.', 'contact_person' => 'Sanjay Mehta', 'credit_limit' => 50000],
            ['name' => 'Beverage Distributors', 'contact_person' => 'Amit Shah', 'credit_limit' => 200000],
            ['name' => 'CleanPro Services', 'contact_person' => 'Priya Nair', 'credit_limit' => 75000],
        ];
        foreach ($allHotels as $h) {
            foreach ($supplierData as $s) {
                $suppliers->push(Supplier::create([
                    'hotel_id' => $h->id,
                    'name' => $s['name'],
                    'contact_person' => $s['contact_person'],
                    'email' => strtolower(str_replace(' ', '', $s['name'])) . '@supply.com',
                    'phone' => '+91-20-2555-' . rand(1000, 9999),
                    'credit_limit' => $s['credit_limit'],
                    'is_active' => true,
                ]));
            }
        }

        $inventoryItems = [];
        $invData = [
            ['name' => 'Bath Towels', 'category' => 'Linen', 'unit' => 'pieces', 'cost_price' => 250, 'current_stock' => 500, 'minimum_stock' => 100, 'reorder_point' => 150],
            ['name' => 'Pillow Covers', 'category' => 'Linen', 'unit' => 'pieces', 'cost_price' => 150, 'current_stock' => 400, 'minimum_stock' => 80, 'reorder_point' => 120],
            ['name' => 'Shampoo Bottles', 'category' => 'Amenities', 'unit' => 'pieces', 'cost_price' => 30, 'current_stock' => 1000, 'minimum_stock' => 200, 'reorder_point' => 300],
            ['name' => 'Soap Bars', 'category' => 'Amenities', 'unit' => 'pieces', 'cost_price' => 20, 'current_stock' => 1500, 'minimum_stock' => 300, 'reorder_point' => 400],
            ['name' => 'Cleaning Solution', 'category' => 'Cleaning', 'unit' => 'liters', 'cost_price' => 150, 'current_stock' => 80, 'minimum_stock' => 20, 'reorder_point' => 30],
            ['name' => 'Laundry Detergent', 'category' => 'Cleaning', 'unit' => 'kg', 'cost_price' => 120, 'current_stock' => 50, 'minimum_stock' => 15, 'reorder_point' => 25],
            ['name' => 'Mineral Water', 'category' => 'Beverages', 'unit' => 'bottles', 'cost_price' => 15, 'current_stock' => 2000, 'minimum_stock' => 500, 'reorder_point' => 700],
            ['name' => 'Coffee Beans', 'category' => 'Beverages', 'unit' => 'kg', 'cost_price' => 800, 'current_stock' => 25, 'minimum_stock' => 10, 'reorder_point' => 15],
            ['name' => 'Light Bulbs', 'category' => 'Maintenance', 'unit' => 'pieces', 'cost_price' => 80, 'current_stock' => 100, 'minimum_stock' => 30, 'reorder_point' => 40],
            ['name' => 'Air Freshener', 'category' => 'Amenities', 'unit' => 'pieces', 'cost_price' => 120, 'current_stock' => 60, 'minimum_stock' => 20, 'reorder_point' => 30],
        ];
        foreach ($allHotels as $h) {
            foreach ($invData as $inv) {
                $inventoryItems[] = InventoryItem::create([
                    'hotel_id' => $h->id,
                    'supplier_id' => $suppliers->where('hotel_id', $h->id)->random()->id,
                    'name' => $inv['name'],
                    'sku' => 'SKU-' . strtoupper(Str::random(6)),
                    'category' => $inv['category'],
                    'unit' => $inv['unit'],
                    'cost_price' => $h->currency === 'INR' ? $inv['cost_price'] : $inv['cost_price'] / 80,
                    'current_stock' => $inv['current_stock'],
                    'minimum_stock' => $inv['minimum_stock'],
                    'maximum_stock' => $inv['current_stock'] * 3,
                    'reorder_point' => $inv['reorder_point'],
                    'is_active' => true,
                ]);
            }
        }

        $expenseCategories = collect();
        $expCatNames = ['Housekeeping Supplies', 'F&B Supplies', 'Maintenance', 'Utilities', 'Staff Welfare', 'Marketing'];
        foreach ($allHotels as $h) {
            foreach ($expCatNames as $i => $ecn) {
                $expenseCategories->push(ExpenseCategory::create([
                    'hotel_id' => $h->id,
                    'name' => $ecn,
                    'slug' => Str::slug($ecn . '-' . $h->id),
                    'description' => "Expenses related to {$ecn}",
                    'is_active' => true,
                ]));
            }
        }

        $allGuests = $guests->toArray();
        $reservations = [];
        foreach ($allHotels as $h) {
            $hGuests = $guests->where('hotel_id', $h->id);
            $hRatePlans = $ratePlans->where('hotel_id', $h->id);
            $hRooms = $rooms->where('hotel_id', $h->id)->where('status', 'available');
            $hStaff = collect($staffUsers);

            if ($hGuests->isEmpty() || $hRatePlans->isEmpty() || $hRooms->isEmpty()) continue;

            for ($r = 0; $r < 15; $r++) {
                $guest = $hGuests->random();
                $ratePlan = $hRatePlans->random();
                $room = $hRooms->isNotEmpty() ? $hRooms->random() : null;
                $checkIn = now()->addDays(rand(-30, 30))->toDateString();
                $nights = rand(1, 5);
                $checkOut = \Carbon\Carbon::parse($checkIn)->addDays($nights)->toDateString();
                $roomRate = $room ? $room->roomType->base_price * $ratePlan->rate_multiplier : 150;
                $total = $roomRate * $nights;
                $tax = $total * ($h->tax_rate / 100);
                $serviceCharge = $total * ($h->service_charge_rate / 100);
                $bookingSources = ['direct', 'website', 'phone', 'ota', 'corporate'];
                $statuses = ['confirmed', 'checked_in', 'checked_out', 'completed', 'cancelled'];

                $res = Reservation::create([
                    'hotel_id' => $h->id,
                    'reservation_number' => 'RES-' . strtoupper(Str::random(8)),
                    'guest_id' => $guest->id,
                    'rate_plan_id' => $ratePlan->id,
                    'corporate_account_id' => rand(0, 1) ? $corporateAccounts->where('hotel_id', $h->id)->random()->id : null,
                    'travel_agent_id' => null,
                    'booking_source' => $bookingSources[array_rand($bookingSources)],
                    'status' => $statuses[array_rand($statuses)],
                    'check_in_date' => $checkIn,
                    'check_out_date' => $checkOut,
                    'adults' => rand(1, 2),
                    'children' => rand(0, 1),
                    'rooms_count' => 1,
                    'room_rate' => $roomRate,
                    'total_amount' => $total,
                    'discount_amount' => rand(0, 1) ? $total * 0.1 : 0,
                    'tax_amount' => $tax,
                    'service_charge' => $serviceCharge,
                    'paid_amount' => rand(0, 1) ? $total + $tax + $serviceCharge : 0,
                    'special_requests' => rand(0, 1) ? ['Late check-in', 'High floor', 'Extra pillows', 'Non-smoking'][array_rand([0,1,2,3])] : null,
                    'created_by' => $hStaff->random()->id,
                ]);
                $reservations[] = $res;

                if ($room) {
                    ReservationRoom::create([
                        'reservation_id' => $res->id,
                        'room_type_id' => $room->room_type_id,
                        'room_id' => $room->id,
                        'rate_per_night' => $roomRate,
                        'nights' => $nights,
                        'subtotal' => $total,
                        'status' => $res->status === 'completed' ? 'completed' : ($res->status === 'cancelled' ? 'cancelled' : 'reserved'),
                    ]);
                }

                ReservationGuest::create([
                    'reservation_id' => $res->id,
                    'guest_id' => $guest->id,
                    'role' => 'primary',
                ]);

                $folio = Folio::create([
                    'hotel_id' => $h->id,
                    'folio_number' => 'FOL-' . strtoupper(Str::random(8)),
                    'guest_id' => $guest->id,
                    'reservation_id' => $res->id,
                    'subtotal' => $total,
                    'tax_amount' => $tax,
                    'service_charge' => $serviceCharge,
                    'total_amount' => $total + $tax + $serviceCharge,
                    'paid_amount' => $res->paid_amount,
                    'balance' => ($total + $tax + $serviceCharge) - $res->paid_amount,
                    'status' => $res->status === 'completed' ? 'closed' : 'open',
                ]);

                FolioItem::create([
                    'folio_id' => $folio->id,
                    'category' => 'Room Charge',
                    'description' => "Room charge for {$nights} nights",
                    'amount' => $total,
                    'tax_amount' => $tax,
                ]);
                if (rand(0, 1)) {
                    FolioItem::create([
                        'folio_id' => $folio->id,
                        'category' => 'Restaurant',
                        'description' => 'In-room dining',
                        'amount' => rand(200, 800),
                        'tax_amount' => rand(20, 80),
                    ]);
                }

                GuestStay::create([
                    'hotel_id' => $h->id,
                    'reservation_id' => $res->id,
                    'guest_id' => $guest->id,
                    'room_id' => $room?->id,
                    'folio_id' => $folio->id,
                    'check_in_at' => $res->status !== 'pending' ? \Carbon\Carbon::parse($checkIn)->addHours(rand(12, 15)) : null,
                    'check_out_at' => in_array($res->status, ['checked_out', 'completed']) ? \Carbon\Carbon::parse($checkOut)->addHours(rand(8, 12)) : null,
                    'status' => match($res->status) {
                        'checked_in' => 'active',
                        'checked_out', 'completed' => 'completed',
                        'cancelled' => 'cancelled',
                        default => 'reserved',
                    },
                    'room_charges' => $total,
                    'total_charges' => $total + $tax,
                ]);

                $invTotal = $total + $tax + $serviceCharge;
                $invoice = Invoice::create([
                    'hotel_id' => $h->id,
                    'invoice_number' => 'INV-' . strtoupper(Str::random(8)),
                    'guest_id' => $guest->id,
                    'reservation_id' => $res->id,
                    'folio_id' => $folio->id,
                    'subtotal' => $total,
                    'tax_amount' => $tax,
                    'service_charge' => $serviceCharge,
                    'total_amount' => $invTotal,
                    'paid_amount' => $res->paid_amount,
                    'due_amount' => $invTotal - $res->paid_amount,
                    'status' => $res->paid_amount >= $invTotal ? 'paid' : 'pending',
                    'due_date' => \Carbon\Carbon::parse($checkOut)->addDays(7)->toDateString(),
                    'created_by' => $hStaff->random()->id,
                ]);

                InvoiceItem::create([
                    'invoice_id' => $invoice->id,
                    'description' => "Room charges - {$nights} nights",
                    'quantity' => $nights,
                    'unit_price' => $roomRate,
                    'total' => $total,
                    'tax_rate' => $h->tax_rate,
                    'tax_amount' => $tax,
                ]);

                if ($res->paid_amount > 0) {
                    $methods = ['cash', 'card', 'upi', 'bank_transfer'];
                    Payment::create([
                        'hotel_id' => $h->id,
                        'payment_number' => 'PAY-' . strtoupper(Str::random(8)),
                        'guest_id' => $guest->id,
                        'reservation_id' => $res->id,
                        'invoice_id' => $invoice->id,
                        'folio_id' => $folio->id,
                        'type' => 'payment',
                        'method' => $methods[array_rand($methods)],
                        'amount' => $res->paid_amount,
                        'status' => 'completed',
                        'received_by' => $hStaff->random()->id,
                    ]);
                }
            }
        }

        $staffMembers = collect();
        $departments = ['Front Desk', 'Housekeeping', 'Kitchen', 'Maintenance', 'Accounts', 'Security', 'Spa'];
        $designations = ['Manager', 'Supervisor', 'Staff', 'Trainee', 'Lead'];
        foreach ($allHotels as $h) {
            for ($s = 0; $s < 12; $s++) {
                $fn = $guestFirstNames[array_rand($guestFirstNames)];
                $ln = $guestLastNames[array_rand($guestLastNames)];
                $staffMembers->push(Staff::create([
                    'hotel_id' => $h->id,
                    'user_id' => $staffUsers[array_rand(range(0, count($staffUsers) - 1))]->id,
                    'employee_id' => 'EMP-' . strtoupper(Str::random(6)),
                    'first_name' => $fn,
                    'last_name' => $ln,
                    'email' => strtolower($fn . '.' . $ln . '@hotel.com'),
                    'phone' => '+91-' . rand(70000, 99999) . rand(10000, 99999),
                    'department' => $departments[array_rand($departments)],
                    'designation' => $designations[array_rand($designations)],
                    'salary' => rand(20000, 80000),
                    'joining_date' => now()->subMonths(rand(1, 36))->toDateString(),
                    'is_active' => true,
                ]));
            }
        }

        foreach ($staffMembers as $sm) {
            $shiftStart = ['06:00', '08:00', '14:00', '22:00'];
            $shiftEnd = ['14:00', '16:00', '22:00', '06:00'];
            $si = array_rand($shiftStart);
            StaffShift::create([
                'staff_id' => $sm->id,
                'hotel_id' => $sm->hotel_id,
                'name' => ['Morning', 'Day', 'Evening', 'Night'][$si],
                'start_time' => $shiftStart[$si],
                'end_time' => $shiftEnd[$si],
                'date' => now()->toDateString(),
            ]);

            for ($d = 0; $d < 14; $d++) {
                $statuses = ['present', 'present', 'present', 'absent', 'late'];
                StaffAttendance::create([
                    'staff_id' => $sm->id,
                    'hotel_id' => $sm->hotel_id,
                    'date' => now()->subDays($d)->toDateString(),
                    'status' => $statuses[array_rand($statuses)],
                    'clock_in' => $shiftStart[$si] . ':00',
                    'clock_out' => $shiftEnd[$si] . ':00',
                ]);
            }
        }

        $leaveTypes = ['sick', 'personal', 'casual', 'earned'];
        $leaveStatuses = ['pending', 'approved', 'approved', 'rejected'];
        foreach ($staffMembers->take(6) as $sm) {
            StaffLeave::create([
                'staff_id' => $sm->id,
                'hotel_id' => $sm->hotel_id,
                'type' => $leaveTypes[array_rand($leaveTypes)],
                'start_date' => now()->addDays(rand(5, 30))->toDateString(),
                'end_date' => now()->addDays(rand(31, 35))->toDateString(),
                'reason' => 'Personal reason',
                'status' => $leaveStatuses[array_rand($leaveStatuses)],
            ]);
        }

        $hkTypes = ['cleaning', 'deep_cleaning', 'turnover', 'inspection'];
        $hkStatuses = ['pending', 'in_progress', 'completed', 'completed', 'pending'];
        $hkPriorities = ['low', 'medium', 'high', 'urgent'];
        foreach ($allHotels as $h) {
            $hRooms = $rooms->where('hotel_id', $h->id);
            $hStaff = $staffMembers->where('hotel_id', $h->id);
            for ($t = 0; $t < 8; $t++) {
                HousekeepingTask::create([
                    'hotel_id' => $h->id,
                    'room_id' => $hRooms->isNotEmpty() ? $hRooms->random()->id : $rooms->first()->id,
                    'staff_id' => $hStaff->isNotEmpty() ? $hStaff->random()->id : null,
                    'type' => $hkTypes[array_rand($hkTypes)],
                    'status' => $hkStatuses[array_rand($hkStatuses)],
                    'priority' => $hkPriorities[array_rand($hkPriorities)],
                    'description' => 'Routine housekeeping task',
                    'checklist' => ['Change linens', 'Clean bathroom', 'Restock amenities', 'Vacuum', 'Check minibar'],
                    'scheduled_at' => now()->addHours(rand(0, 48)),
                ]);
            }
        }

        $maintCategories = ['Plumbing', 'Electrical', 'Furniture', 'AC/HVAC', 'General'];
        foreach ($allHotels as $h) {
            $hRooms = $rooms->where('hotel_id', $h->id);
            $hStaff = $staffMembers->where('hotel_id', $h->id);
            for ($m = 0; $m < 5; $m++) {
                MaintenanceRequest::create([
                    'hotel_id' => $h->id,
                    'room_id' => $hRooms->isNotEmpty() ? $hRooms->random()->id : null,
                    'request_number' => 'MRQ-' . strtoupper(Str::random(6)),
                    'category' => $maintCategories[array_rand($maintCategories)],
                    'title' => ['Leaking faucet', 'AC not working', 'Broken lamp', 'Wobbly table', 'Toilet clogged'][array_rand([0,1,2,3,4])],
                    'priority' => $hkPriorities[array_rand($hkPriorities)],
                    'status' => ['pending', 'in_progress', 'completed', 'completed'][array_rand([0,1,2,3])],
                    'assigned_to' => $hStaff->isNotEmpty() ? $hStaff->random()->id : null,
                    'estimated_cost' => rand(200, 5000),
                ]);
            }
        }

        foreach ($allHotels as $h) {
            $hGuests = $guests->where('hotel_id', $h->id);
            $hMenuItems = $menuItems->where('hotel_id', $h->id);
            if ($hGuests->isEmpty() || $hMenuItems->isEmpty()) continue;

            for ($o = 0; $o < 8; $o++) {
                $subtotal = 0;
                $orderItems = [];
                $itemCount = rand(1, 3);
                for ($oi = 0; $oi < $itemCount; $oi++) {
                    $mi = $hMenuItems->random();
                    $qty = rand(1, 3);
                    $subtotal += $mi->price * $qty;
                    $orderItems[] = ['menu_item' => $mi, 'qty' => $qty, 'unit_price' => $mi->price];
                }
                $tax = $subtotal * 0.18;
                $order = FoodOrder::create([
                    'hotel_id' => $h->id,
                    'order_number' => 'ORD-' . strtoupper(Str::random(8)),
                    'restaurant_id' => $restaurants->where('hotel_id', $h->id)->first()?->id,
                    'guest_id' => $hGuests->random()->id,
                    'type' => ['dining', 'room_service', 'takeaway'][array_rand([0,1,2])],
                    'status' => ['pending', 'preparing', 'ready', 'served', 'completed'][array_rand([0,1,2,3,4])],
                    'subtotal' => $subtotal,
                    'tax_amount' => $tax,
                    'total_amount' => $subtotal + $tax,
                ]);

                foreach ($orderItems as $oi) {
                    FoodOrderItem::create([
                        'food_order_id' => $order->id,
                        'food_menu_item_id' => $oi['menu_item']->id,
                        'quantity' => $oi['qty'],
                        'unit_price' => $oi['unit_price'],
                        'total' => $oi['unit_price'] * $oi['qty'],
                    ]);
                }
            }
        }

        foreach ($allHotels as $h) {
            $hGuests = $guests->where('hotel_id', $h->id);
            $hSpa = $spaServices->where('hotel_id', $h->id);
            if ($hGuests->isEmpty() || $hSpa->isEmpty()) continue;
            for ($sb = 0; $sb < 4; $sb++) {
                $service = $hSpa->random();
                $date = now()->addDays(rand(1, 14));
                SpaBooking::create([
                    'hotel_id' => $h->id,
                    'booking_number' => 'SPA-' . strtoupper(Str::random(6)),
                    'spa_service_id' => $service->id,
                    'guest_id' => $hGuests->random()->id,
                    'booking_date' => $date->toDateString(),
                    'start_time' => $date->setTime(rand(9, 17), 0)->format('H:i:s'),
                    'end_time' => $date->addMinutes($service->duration_minutes)->format('H:i:s'),
                    'status' => ['confirmed', 'completed', 'cancelled'][array_rand([0,1,2])],
                    'amount' => $service->price,
                ]);
            }
        }

        foreach ($allHotels as $h) {
            $hGuests = $guests->where('hotel_id', $h->id);
            $hActivities = $activities->where('hotel_id', $h->id);
            if ($hGuests->isEmpty() || $hActivities->isEmpty()) continue;
            for ($ab = 0; $ab < 3; $ab++) {
                $act = $hActivities->random();
                ActivityBooking::create([
                    'hotel_id' => $h->id,
                    'booking_number' => 'ACT-' . strtoupper(Str::random(6)),
                    'activity_id' => $act->id,
                    'guest_id' => $hGuests->random()->id,
                    'booking_date' => now()->addDays(rand(1, 14))->toDateString(),
                    'participants' => rand(1, 4),
                    'amount' => $act->price * rand(1, 4),
                    'status' => ['confirmed', 'completed'][array_rand([0,1])],
                ]);
            }
        }

        foreach ($allHotels as $h) {
            $hGuests = $guests->where('hotel_id', $h->id);
            if ($hGuests->isEmpty()) continue;
            for ($er = 0; $er < 2; $er++) {
                EquipmentRental::create([
                    'hotel_id' => $h->id,
                    'rental_number' => 'ER-' . strtoupper(Str::random(6)),
                    'equipment_name' => ['Projector', 'Laptop', 'Camera', 'Golf Club Set'][array_rand([0,1,2,3])],
                    'guest_id' => $hGuests->random()->id,
                    'rental_start' => now()->toDateTimeString(),
                    'hourly_rate' => rand(100, 500),
                    'daily_rate' => rand(500, 3000),
                    'total_amount' => rand(500, 5000),
                    'status' => 'active',
                ]);
            }
        }

        foreach ($allHotels as $h) {
            $hBanquet = $banquetHalls->where('hotel_id', $h->id);
            if ($hBanquet->isEmpty()) continue;
            for ($eb = 0; $eb < 3; $eb++) {
                $hall = $hBanquet->random();
                EventBooking::create([
                    'hotel_id' => $h->id,
                    'booking_number' => 'EVT-' . strtoupper(Str::random(6)),
                    'banquet_hall_id' => $hall->id,
                    'event_type' => ['Wedding Reception', 'Corporate Conference', 'Birthday Party', 'Product Launch'][array_rand([0,1,2,3])],
                    'guest_name' => $guestFirstNames[array_rand($guestFirstNames)] . ' ' . $guestLastNames[array_rand($guestLastNames)],
                    'guest_email' => 'event@example.com',
                    'guest_phone' => '+91-' . rand(70000, 99999) . rand(10000, 99999),
                    'event_date' => now()->addDays(rand(14, 90))->toDateString(),
                    'start_time' => '18:00:00',
                    'end_time' => '23:00:00',
                    'expected_guests' => rand(50, 200),
                    'hall_charges' => $hall->price_per_event,
                    'catering_charges' => rand(50000, 200000),
                    'decoration_charges' => rand(20000, 100000),
                    'total_amount' => $hall->price_per_event + rand(50000, 200000) + rand(20000, 100000),
                    'status' => ['pending', 'confirmed', 'completed'][array_rand([0,1,2])],
                ]);
            }
        }

        foreach ($allHotels as $h) {
            $hSuppliers = $suppliers->where('hotel_id', $h->id);
            if ($hSuppliers->isEmpty()) continue;
            for ($po = 0; $po < 4; $po++) {
                $supplier = $hSuppliers->random();
                $sub = rand(5000, 50000);
                $tax = $sub * 0.18;
                PurchaseOrder::create([
                    'hotel_id' => $h->id,
                    'po_number' => 'PO-' . strtoupper(Str::random(6)),
                    'supplier_id' => $supplier->id,
                    'order_date' => now()->subDays(rand(1, 30))->toDateString(),
                    'expected_delivery' => now()->addDays(rand(3, 14))->toDateString(),
                    'subtotal' => $sub,
                    'tax_amount' => $tax,
                    'total_amount' => $sub + $tax,
                    'status' => ['draft', 'approved', 'ordered', 'delivered', 'received'][array_rand([0,1,2,3,4])],
                    'created_by' => $admin->id,
                ]);
            }
        }

        $expCategories = [];
        foreach ($allHotels as $h) {
            $hExpCats = $expenseCategories->where('hotel_id', $h->id);
            if ($hExpCats->isEmpty()) continue;
            for ($e = 0; $e < 6; $e++) {
                $cat = $hExpCats->random();
                Expense::create([
                    'hotel_id' => $h->id,
                    'expense_category_id' => $cat->id,
                    'description' => $cat->name . ' - ' . Str::title(Str::random(8)),
                    'amount' => rand(500, 20000),
                    'expense_date' => now()->subDays(rand(1, 30))->toDateString(),
                    'payment_method' => ['cash', 'card', 'bank_transfer'][array_rand([0,1,2])],
                    'status' => ['pending', 'approved', 'rejected'][array_rand([0,1,2])],
                    'reference_number' => 'EXP-' . strtoupper(Str::random(6)),
                    'created_by' => $admin->id,
                ]);
            }
        }

        foreach ($allHotels as $h) {
            $hGuests = $guests->where('hotel_id', $h->id)->take(5);
            foreach ($hGuests as $g) {
                LoyaltyTransaction::create([
                    'guest_id' => $g->id,
                    'hotel_id' => $h->id,
                    'type' => 'earn',
                    'points' => rand(100, 2000),
                    'description' => 'Stay points earned',
                ]);
            }
        }

        $emailTemplateData = [
            ['name' => 'Booking Confirmation', 'slug' => 'booking-confirmation', 'subject' => 'Your booking at {{hotel_name}} is confirmed!', 'body' => 'Dear {{guest_name}},\n\nYour reservation {{reservation_number}} at {{hotel_name}} is confirmed.\n\nCheck-in: {{check_in_date}}\nCheck-out: {{check_out_date}}\n\nThank you for choosing us!', 'variables' => ['guest_name', 'hotel_name', 'reservation_number', 'check_in_date', 'check_out_date']],
            ['name' => 'Check-in Reminder', 'slug' => 'checkin-reminder', 'subject' => 'Your check-in at {{hotel_name}} is tomorrow', 'body' => 'Dear {{guest_name}},\n\nThis is a reminder that your check-in at {{hotel_name}} is scheduled for tomorrow.\n\nWe look forward to welcoming you!', 'variables' => ['guest_name', 'hotel_name']],
            ['name' => 'Welcome Email', 'slug' => 'welcome', 'subject' => 'Welcome to {{hotel_name}}!', 'body' => 'Dear {{guest_name}},\n\nWelcome to {{hotel_name}}! We hope you enjoy your stay.', 'variables' => ['guest_name', 'hotel_name']],
            ['name' => 'Feedback Request', 'slug' => 'feedback', 'subject' => 'How was your stay at {{hotel_name}}?', 'body' => 'Dear {{guest_name}},\n\nThank you for staying with us. We would love to hear your feedback.', 'variables' => ['guest_name', 'hotel_name']],
            ['name' => 'Invoice Generated', 'slug' => 'invoice', 'subject' => 'Invoice {{invoice_number}} from {{hotel_name}}', 'body' => 'Dear {{guest_name}},\n\nYour invoice {{invoice_number}} for {{total_amount}} has been generated.', 'variables' => ['guest_name', 'hotel_name', 'invoice_number', 'total_amount']],
        ];
        foreach ($allHotels as $h) {
            foreach ($emailTemplateData as $et) {
                EmailTemplate::firstOrCreate(
                    ['slug' => $et['slug'] . '-' . $h->id],
                    [
                        'hotel_id' => $h->id,
                        'name' => $et['name'],
                        'subject' => $et['subject'],
                        'body' => $et['body'],
                        'variables' => $et['variables'],
                        'is_active' => true,
                    ]
                );
            }
        }
    }
}
