<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class HasAnyPermission
{
    public function handle(Request $request, Closure $next, string $permissions): Response
    {
        $user = $request->user();
        if (!$user) abort(403);

        if ($user->hasSlugRole('super-admin')) {
            return $next($request);
        }

        $permissionList = explode('|', $permissions);

        if ($user->hasAnyPermission($permissionList)) {
            return $next($request);
        }

        abort(403, 'Unauthorized. You do not have the required permissions.');
    }
}
