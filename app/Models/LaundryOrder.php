<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LaundryOrder extends Model
{
    use HasFactory;

    protected $table = 'laundry_orders';

    protected $fillable = [
        'hotel_id', 'order_number', 'guest_stay_id', 'room_id', 'status', 'subtotal',
        'tax_amount', 'total_amount', 'picked_up_at', 'completed_at', 'notes', 'created_by',
    ];

    protected function casts(): array
    {
        return [
            'subtotal' => 'decimal:2',
            'tax_amount' => 'decimal:2',
            'total_amount' => 'decimal:2',
            'picked_up_at' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function guestStay(): BelongsTo
    {
        return $this->belongsTo(GuestStay::class);
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function laundryOrderItems(): HasMany
    {
        return $this->hasMany(LaundryOrderItem::class);
    }
}
