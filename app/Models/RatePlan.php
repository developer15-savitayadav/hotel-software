<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class RatePlan extends Model
{
    use HasFactory;

    protected $table = 'rate_plans';

    protected $fillable = [
        'hotel_id', 'name', 'slug', 'description', 'rate_type', 'base_rate',
        'min_stay', 'max_stay', 'includes_breakfast', 'cancellation_policy', 'is_active',
    ];

    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (RatePlan $model) {
            if (empty($model->slug) && !empty($model->name)) {
                $model->slug = static::generateUniqueSlug($model->name);
            }
        });

        static::updating(function (RatePlan $model) {
            if ($model->isDirty('name') && !$model->isDirty('slug')) {
                $model->slug = static::generateUniqueSlug($model->name, $model->id);
            }
        });
    }

    public static function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $slug = \Illuminate\Support\Str::slug($name);
        $query = static::where('slug', $slug);
        if ($ignoreId) {
            $query->where('id', '!=', $ignoreId);
        }
        while ($query->exists()) {
            $slug = $slug . '-' . rand(1, 9999);
            $query = static::where('slug', $slug);
            if ($ignoreId) {
                $query->where('id', '!=', $ignoreId);
            }
        }
        return $slug;
    }

    protected function casts(): array
    {
        return [
            'base_rate' => 'decimal:2',
            'min_stay' => 'integer',
            'max_stay' => 'integer',
            'includes_breakfast' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function seasonalPricings(): HasMany
    {
        return $this->hasMany(SeasonalPricing::class);
    }

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }
}
