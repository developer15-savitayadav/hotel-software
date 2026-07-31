<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LoyaltyTier extends Model
{
    use HasFactory;

    protected $table = 'loyalty_tiers';

    protected $fillable = [
        'hotel_id', 'name', 'slug', 'min_points', 'points_multiplier',
        'benefits', 'color', 'sort_order', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'min_points' => 'integer',
            'points_multiplier' => 'decimal:2',
            'benefits' => 'array',
            'sort_order' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function guests(): HasMany
    {
        return $this->hasMany(Guest::class);
    }
}
