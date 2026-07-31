<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FoodMenuItem extends Model
{
    use HasFactory;

    protected $table = 'food_menu_items';

    protected $fillable = [
        'hotel_id', 'food_category_id', 'name', 'description', 'price', 'cost_price',
        'image', 'is_vegetarian', 'is_vegan', 'is_gluten_free', 'preparation_time',
        'is_available', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'cost_price' => 'decimal:2',
            'is_vegetarian' => 'boolean',
            'is_vegan' => 'boolean',
            'is_gluten_free' => 'boolean',
            'preparation_time' => 'integer',
            'is_available' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function foodCategory(): BelongsTo
    {
        return $this->belongsTo(FoodCategory::class);
    }

    public function foodOrderItems(): HasMany
    {
        return $this->hasMany(FoodOrderItem::class);
    }
}
