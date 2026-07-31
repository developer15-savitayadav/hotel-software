<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Guest extends Model
{
    use HasFactory;

    protected $table = 'guests';

    protected $fillable = [
        'hotel_id', 'first_name', 'last_name', 'email', 'phone', 'alternative_phone',
        'date_of_birth', 'gender', 'nationality', 'company_name', 'address', 'city',
        'state', 'country', 'zip_code', 'id_type', 'id_number', 'id_document_path',
        'is_vip', 'is_blacklisted', 'blacklist_reason', 'loyalty_tier_id',
        'loyalty_points', 'total_stays', 'total_spent', 'notes',
    ];

    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date',
            'is_vip' => 'boolean',
            'is_blacklisted' => 'boolean',
            'loyalty_points' => 'integer',
            'total_stays' => 'integer',
            'total_spent' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function loyaltyTier(): BelongsTo
    {
        return $this->belongsTo(LoyaltyTier::class);
    }

    public function preferences(): HasMany
    {
        return $this->hasMany(GuestPreference::class);
    }

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }

    public function guestStays(): HasMany
    {
        return $this->hasMany(GuestStay::class);
    }

    public function folios(): HasMany
    {
        return $this->hasMany(Folio::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function getFullNameAttribute(): string
    {
        return "{$this->first_name} {$this->last_name}";
    }
}
