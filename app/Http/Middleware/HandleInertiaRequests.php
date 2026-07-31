<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Traits\HasRoles;

class HandleInertiaRequests
{
    protected static ?array $sharedPermissions = null;

    public function handle(Request $request, \Closure $next): mixed
    {
        Inertia::share([
            'auth' => function () {
                $user = request()->user(); // ✅ Use request() helper
                if (!$user) {
                    return null;
                }
                return [
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'phone' => $user->phone,
                        'avatar' => $user->avatar,
                        'avatar_url' => $user->avatar_url,
                        'is_active' => $user->is_active,
                        'has_super_admin' => $user->hasSlugRole('super-admin'),
                        'roles' => $user->getRoleNames()->toArray(),
                        'permissions' => $user->getAllPermissions()->pluck('name')->toArray(),
                        'hotels' => $user->hasSlugRole('super-admin')
                            ? \App\Models\Hotel::where('is_active', true)->get()->map(fn($hotel) => [
                                'id' => $hotel->id,
                                'name' => $hotel->name,
                                'slug' => $hotel->slug,
                                'logo' => $hotel->logo,
                                'is_primary' => false,
                            ])
                            : $user->hotels->map(fn($hotel) => [
                                'id' => $hotel->id,
                                'name' => $hotel->name,
                                'slug' => $hotel->slug,
                                'logo' => $hotel->logo,
                                'is_primary' => $hotel->pivot->is_primary,
                            ]),
                        'current_hotel_id' => request()->session()->get('hotel_id'),
                        'current_hotel' => request()->session()->get('hotel_id')
                            ? ($user->hasSlugRole('super-admin')
                                ? \App\Models\Hotel::find(request()->session()->get('hotel_id'))?->only(['id', 'name', 'slug', 'logo', 'currency', 'timezone'])
                                : $user->hotels->find(request()->session()->get('hotel_id'))?->only(['id', 'name', 'slug', 'logo', 'currency', 'timezone']))
                            : null,
                    ],
                ];
            },
            'ziggy' => function () {
                $ziggyConfig = config('ziggy') ?? []; // ✅ Ensure it's an array

                return array_merge(
                    ['location' => url()->current()],
                    $ziggyConfig
                );
            },
            'flash' => function () {
                return [
                    'success' => request()->session()->get('success'), // ✅ Use request() helper
                    'error' => request()->session()->get('error'), // ✅ Use request() helper
                ];
            },
        ]);

        return $next($request);
    }
}
