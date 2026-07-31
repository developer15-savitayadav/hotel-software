<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EquipmentRental extends Model
{
    use HasFactory;

    protected $table = 'equipment_rentals';

    protected $fillable = [
        'hotel_id', 'guest_id', 'reservation_id', 'folio_id', 'equipment_name',
        'rental_date', 'return_date', 'rental_fee', 'deposit', 'status', 'notes',
    ];

    protected function casts(): array
    {
        return [
            'rental_date' => 'date',
            'return_date' => 'date',
            'rental_fee' => 'decimal:2',
            'deposit' => 'decimal:2',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function guest(): BelongsTo
    {
        return $this->belongsTo(Guest::class);
    }

    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    public function folio(): BelongsTo
    {
        return $this->belongsTo(Folio::class);
    }
}
