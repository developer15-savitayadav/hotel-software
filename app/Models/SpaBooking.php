<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SpaBooking extends Model
{
    use HasFactory;

    protected $table = 'spa_bookings';

    protected $fillable = [
        'hotel_id', 'spa_service_id', 'guest_id', 'reservation_id', 'staff_id',
        'folio_id', 'booking_date', 'booking_time', 'duration_minutes', 'status',
        'total_amount', 'notes',
    ];

    protected function casts(): array
    {
        return [
            'booking_date' => 'date',
            'duration_minutes' => 'integer',
            'total_amount' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function spaService(): BelongsTo
    {
        return $this->belongsTo(SpaService::class);
    }

    public function guest(): BelongsTo
    {
        return $this->belongsTo(Guest::class);
    }

    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    public function staff(): BelongsTo
    {
        return $this->belongsTo(Staff::class);
    }

    public function folio(): BelongsTo
    {
        return $this->belongsTo(Folio::class);
    }
}
