<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, HasApiTokens, HasRoles;

    protected $fillable = [
        'name', 'first_name', 'last_name', 'email', 'password', 'phone',
        'country', 'avatar', 'is_active', 'last_login_at',
        'email_notifications', 'sms_notifications', 'push_notifications',
        'marketing_emails', 'booking_confirmations', 'special_offers',
        'loyalty_program', 'room_type_preference', 'pillow_type',
        'extra_beds', 'airport_transfer', 'dietary_preferences',
    ];

    protected $hidden = [
        'password', 'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
            'last_login_at' => 'datetime',
        ];
    }

    public function hotels(): BelongsToMany
    {
        return $this->belongsToMany(Hotel::class, 'user_hotels')
            ->withPivot('is_primary')
            ->withTimestamps();
    }

    public function assignedHotels(): BelongsToMany
    {
        return $this->belongsToMany(Hotel::class, 'user_hotels')
            ->withPivot('is_primary')
            ->withTimestamps();
    }

    public function loginHistories(): HasMany
    {
        return $this->hasMany(LoginHistory::class);
    }

    public function hotelRoles(): HasMany
    {
        return $this->hasMany(UserRole::class);
    }

    public function hasHotelAccess(Hotel $hotel): bool
    {
        if ($this->hasSlugRole('super-admin')) {
            return true;
        }
        return $this->hotels()->where('hotels.id', $hotel->id)->exists();
    }

    public function hasSlugRole(string $slug): bool
    {
        $role = \App\Models\Role::where('slug', $slug)->first();
        return $role ? $this->hasRole($role) : false;
    }

    public function getAvatarUrlAttribute(): ?string
    {
        if (!$this->avatar) {
            return null;
        }
        return asset('storage/' . $this->avatar);
    }
}
