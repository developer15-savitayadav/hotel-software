<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Hotel extends Model
{
    use HasFactory;

    protected $table = 'hotels';

    protected $fillable = [
        'resort_group_id', 'name', 'slug', 'description', 'logo', 'status',
        'contact_email', 'contact_phone', 'website', 'address_line_1', 'address_line_2',
        'city', 'state', 'country', 'zip_code', 'latitude', 'longitude', 'currency',
        'timezone', 'tax_rate', 'tax_name', 'service_charge_rate', 'settings',
        'is_active', 'created_by',
    ];

    protected function casts(): array
    {
        return [
            'tax_rate' => 'decimal:2',
            'service_charge_rate' => 'decimal:2',
            'settings' => 'array',
            'is_active' => 'boolean',
        ];
    }

    public function resortGroup(): BelongsTo
    {
        return $this->belongsTo(ResortGroup::class, 'resort_group_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function buildings(): HasMany
    {
        return $this->hasMany(Building::class);
    }

    public function floors(): HasMany
    {
        return $this->hasMany(Floor::class);
    }

    public function rooms(): HasMany
    {
        return $this->hasMany(Room::class);
    }

    public function guests(): HasMany
    {
        return $this->hasMany(Guest::class);
    }

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }

    public function staff(): HasMany
    {
        return $this->hasMany(Staff::class);
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_hotels')->withPivot('is_primary');
    }

    public function images(): HasMany
    {
        return $this->hasMany(HotelImage::class);
    }
}
