<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LostFoundItem extends Model
{
    use HasFactory;

    protected $table = 'lost_found_items';

    protected $fillable = [
        'hotel_id', 'item_name', 'description', 'location_found', 'room_id',
        'guest_id', 'reservation_id', 'date_found', 'status', 'image', 'notes',
        'claimed_by', 'claimed_at', 'handled_by',
    ];

    protected function casts(): array
    {
        return [
            'date_found' => 'date',
            'claimed_at' => 'datetime',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function guest(): BelongsTo
    {
        return $this->belongsTo(Guest::class);
    }

    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    public function handledBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'handled_by');
    }
}
