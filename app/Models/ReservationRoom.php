<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReservationRoom extends Model
{
    use HasFactory;

    protected $table = 'reservation_rooms';

    protected $fillable = [
        'reservation_id',
        'room_type_id',
        'room_id',
        'bed_id',
        'rate_per_night',
        'nights',
        'subtotal',
        'status',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'rate_per_night' => 'decimal:2',
            'nights' => 'integer',
            'subtotal' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    public function roomType(): BelongsTo
    {
        return $this->belongsTo(RoomType::class);
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function bed(): BelongsTo
    {
        return $this->belongsTo(Bed::class);
    }
}
