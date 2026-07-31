<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LaundryItem extends Model
{
    use HasFactory;

    protected $table = 'laundry_items';

    protected $fillable = [
        'hotel_id', 'name', 'category', 'price', 'processing_time_hours', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'processing_time_hours' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function laundryOrderItems(): HasMany
    {
        return $this->hasMany(LaundryOrderItem::class);
    }
}
