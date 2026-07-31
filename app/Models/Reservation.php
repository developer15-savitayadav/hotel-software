<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Reservation extends Model
{
    use HasFactory;

    protected $table = 'reservations';

    protected $fillable = [
        'hotel_id', 'reservation_number', 'guest_id', 'rate_plan_id',
        'corporate_account_id', 'travel_agent_id', 'booking_source', 'status',
        'check_in_date', 'check_out_date', 'check_in_time', 'check_out_time',
        'actual_check_in', 'actual_check_out', 'adults', 'children', 'rooms_count',
        'room_rate', 'total_amount', 'discount_amount', 'tax_amount', 'service_charge',
        'paid_amount', 'security_deposit', 'refund_amount', 'special_requests',
        'internal_notes', 'cancellation_reason', 'cancelled_at', 'cancelled_by', 'created_by',
    ];

    protected function casts(): array
    {
        return [
            'check_in_date' => 'date',
            'check_out_date' => 'date',
            'actual_check_in' => 'datetime',
            'actual_check_out' => 'datetime',
            'cancelled_at' => 'datetime',
            'adults' => 'integer',
            'children' => 'integer',
            'rooms_count' => 'integer',
            'room_rate' => 'decimal:2',
            'total_amount' => 'decimal:2',
            'discount_amount' => 'decimal:2',
            'tax_amount' => 'decimal:2',
            'service_charge' => 'decimal:2',
            'paid_amount' => 'decimal:2',
            'security_deposit' => 'decimal:2',
            'refund_amount' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function guest(): BelongsTo
    {
        return $this->belongsTo(Guest::class);
    }

    public function ratePlan(): BelongsTo
    {
        return $this->belongsTo(RatePlan::class);
    }

    public function corporateAccount(): BelongsTo
    {
        return $this->belongsTo(CorporateAccount::class);
    }

    public function travelAgent(): BelongsTo
    {
        return $this->belongsTo(TravelAgent::class);
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function cancelledBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'cancelled_by');
    }

    public function reservationRooms(): HasMany
    {
        return $this->hasMany(ReservationRoom::class);
    }

    public function reservationGuests(): HasMany
    {
        return $this->hasMany(ReservationGuest::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class, 'reservation_id');
    }

    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class, 'reservation_id');
    }
}
