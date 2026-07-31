<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActivityBooking extends Model
{
    use HasFactory;

    protected $table = 'activity_bookings';

    protected $fillable = [
        'hotel_id', 'activity_id', 'guest_id', 'reservation_id', 'folio_id',
        'booking_date', 'booking_time', 'participants', 'total_amount', 'status', 'notes',
    ];

    protected function casts(): array
    {
        return [
            'booking_date' => 'date',
            'participants' => 'integer',
            'total_amount' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function activity(): BelongsTo
    {
        return $this->belongsTo(Activity::class);
    }

    public function guest(): BelongsTo
    {
        return $this->belongsTo(Guest::class);
    }

    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    public function folio(): BelongsTo
    {
        return $this->belongsTo(Folio::class);
    }
}
