<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LaundryOrderItem extends Model
{
    use HasFactory;

    protected $table = 'laundry_order_items';

    protected $fillable = [
        'hotel_id', 'laundry_order_id', 'laundry_item_id', 'quantity', 'unit_price',
        'total_price', 'special_instructions',
    ];

    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'unit_price' => 'decimal:2',
            'total_price' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function laundryOrder(): BelongsTo
    {
        return $this->belongsTo(LaundryOrder::class);
    }

    public function laundryItem(): BelongsTo
    {
        return $this->belongsTo(LaundryItem::class);
    }
}
