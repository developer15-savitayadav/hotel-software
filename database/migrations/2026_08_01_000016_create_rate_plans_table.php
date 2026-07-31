<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rate_plans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('hotel_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('code', 20)->nullable();
            $table->decimal('base_rate', 10, 2);
            $table->decimal('rate_multiplier', 5, 2)->default(1.00);
            $table->string('cancellation_policy', 50)->default('flexible');
            $table->integer('cancellation_days')->default(0);
            $table->decimal('cancellation_fee', 8, 2)->default(0);
            $table->boolean('includes_breakfast')->default(false);
            $table->boolean('is_refundable')->default(true);
            $table->boolean('is_prepaid')->default(false);
            $table->integer('min_stay_nights')->default(1);
            $table->integer('max_stay_nights')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->index(['hotel_id', 'is_active']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rate_plans');
    }
};
