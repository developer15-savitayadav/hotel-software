<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ResortGroup extends Model
{
    use HasFactory;

    protected $table = 'resort_groups';

    protected $fillable = [
        'name', 'slug', 'description', 'logo', 'contact_email', 'contact_phone',
        'website', 'address', 'city', 'state', 'country', 'zip_code', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }

    public function hotels(): HasMany
    {
        return $this->hasMany(Hotel::class);
    }
}
