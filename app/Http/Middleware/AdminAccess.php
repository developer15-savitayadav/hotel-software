<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminAccess
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (!$user) {
            abort(403, 'Unauthorized.');
        }

        if ($user->hasSlugRole('super-admin')) {
            return $next($request);
        }

        if ($user->getAllPermissions()->count() > 0) {
            return $next($request);
        }

        abort(403, 'Unauthorized. Admin access required.');
    }
}
