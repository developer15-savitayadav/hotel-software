<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EventBooking extends Model
{
    use HasFactory;

    protected $table = 'event_bookings';

    protected $fillable = [
        'hotel_id', 'banquet_hall_id', 'event_name', 'event_type', 'contact_name',
        'contact_email', 'contact_phone', 'start_date', 'end_date', 'start_time',
        'end_time', 'guests_count', 'total_amount', 'deposit_amount', 'status', 'notes',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'guests_count' => 'integer',
            'total_amount' => 'decimal:2',
            'deposit_amount' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function banquetHall(): BelongsTo
    {
        return $this->belongsTo(BanquetHall::class);
    }
}
