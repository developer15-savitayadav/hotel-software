<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$contents = \App\Models\Content::select('page', 'section')->get()->groupBy('page')->map(fn($i) => $i->pluck('section'))->toArray();
echo json_encode($contents, JSON_PRETTY_PRINT);
