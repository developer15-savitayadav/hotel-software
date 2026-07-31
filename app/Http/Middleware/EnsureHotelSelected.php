<?php

namespace App\Http\Middleware;

use App\Models\Hotel;
use Closure;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Symfony\Component\HttpFoundation\Response;

class EnsureHotelSelected
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (!$user) {
            return redirect()->route('login');
        }

        if ($user->hasSlugRole('super-admin')) {
            if (!$request->session()->get('hotel_id')) {
                $allHotels = Hotel::where('is_active', true)->get();
                if ($allHotels->count() === 1) {
                    $request->session()->put('hotel_id', $allHotels->first()->id);
                } elseif ($allHotels->count() > 1) {
                    return \Inertia\Inertia::render('Hotel/SelectHotel', [
                        'hotels' => $allHotels,
                    ])->toResponse($request);
                }
            }
            return $next($request);
        }

        if (!$request->session()->get('hotel_id')) {
            $userHotels = $user->hotels;

            if ($userHotels->count() === 1) {
                $request->session()->put('hotel_id', $userHotels->first()->id);
            } elseif ($userHotels->count() > 1) {
                return \Inertia\Inertia::render('Hotel/SelectHotel', [
                    'hotels' => $userHotels,
                ])->toResponse($request);
            } else {
                return redirect()->route('login');
            }
        }

        return $next($request);
    }
}
