<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AuditLogController extends Controller
{
    public function index(Request $request)
    {
        $query = AuditLog::with('user')
            ->where('hotel_id', session('hotel_id'));

        if ($request->action) {
            $query->where('action', $request->action);
        }
        if ($request->user_id) {
            $query->where('user_id', $request->user_id);
        }
        if ($request->date_from) {
            $query->where('created_at', '>=', $request->date_from);
        }
        if ($request->date_to) {
            $query->where('created_at', '<=', $request->date_to . ' 23:59:59');
        }

        $logs = $query->latest()->paginate(30);

        return Inertia::render('Audit/Index', ['logs' => $logs]);
    }

    public function show(AuditLog $auditLog)
    {
        return Inertia::render('Audit/Show', ['log' => $auditLog->load('user')]);
    }
}
