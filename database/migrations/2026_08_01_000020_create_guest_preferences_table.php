<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('guest_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('guest_id')->constrained()->cascadeOnDelete();
            $table->string('preference_type', 50);
            $table->string('preference_key', 100);
            $table->text('preference_value')->nullable();
            $table->timestamps();
            $table->unique(['guest_id', 'preference_type', 'preference_key']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('guest_preferences');
    }
};
