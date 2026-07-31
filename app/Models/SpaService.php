<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SpaService extends Model
{
    use HasFactory;

    protected $table = 'spa_services';

    protected $fillable = [
        'hotel_id', 'name', 'description', 'duration_minutes', 'price', 'cost_price',
        'category', 'image', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'duration_minutes' => 'integer',
            'price' => 'decimal:2',
            'cost_price' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function spaBookings(): HasMany
    {
        return $this->hasMany(SpaBooking::class);
    }
}
