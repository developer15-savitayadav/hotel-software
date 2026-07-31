<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Content extends Model
{
    protected $fillable = ['page', 'section', 'data', 'order', 'is_active'];

    protected $casts = [
        'data' => 'array',
        'is_active' => 'boolean',
    ];

    public function scopePage($query, string $page)
    {
        return $query->where('page', $page);
    }

    public function scopeSection($query, string $section)
    {
        return $query->where('section', $section);
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public static function getContent(string $page, ?string $section = null): mixed
    {
        $query = static::page($page)->active()->orderBy('order');

        if ($section) {
            $query->section($section);
            return $query->first()?->data;
        }

        return $query->get()->groupBy('section')->map->first()->map->data;
    }
}
