<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckHotelAccess
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (!$user) {
            return redirect()->route('login');
        }

        if ($user->hasSlugRole('super-admin')) {
            return $next($request);
        }

        $hotelId = $request->session()->get('hotel_id');

        if (!$hotelId || !$user->hasHotelAccess($user->hotels()->find($hotelId))) {
            abort(403, 'You do not have access to this hotel.');
        }

        return $next($request);
    }
}
