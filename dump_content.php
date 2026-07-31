<?php
use App\Models\Content;

$pages = ['faq', 'about', 'home', 'blog', 'contact', 'destinations', 'experiences', 'facilities', 'offers', 'rooms'];

foreach ($pages as $page) {
    echo "=== $page ===\n";
    $items = Content::where('page', $page)->get();
    foreach ($items as $item) {
        echo "  section: {$item->section}, order: {$item->order}\n";
        $data = $item->data;
        if (is_array($data)) {
            echo "    data_count: " . count($data) . "\n";
            if (count($data) > 0) {
                $first = $data[0] ?? $data;
                if (is_array($first)) {
                    echo "    keys: " . json_encode(array_keys($first)) . "\n";
                }
            }
        }
    }
    echo "\n";
}
