<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('event_bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('hotel_id')->constrained()->cascadeOnDelete();
            $table->string('booking_number')->unique();
            $table->foreignId('banquet_hall_id')->constrained()->cascadeOnDelete();
            $table->string('event_type', 100);
            $table->string('guest_name');
            $table->string('guest_email')->nullable();
            $table->string('guest_phone', 50);
            $table->date('event_date');
            $table->time('start_time');
            $table->time('end_time');
            $table->integer('expected_guests');
            $table->decimal('hall_charges', 10, 2)->default(0);
            $table->decimal('catering_charges', 10, 2)->default(0);
            $table->decimal('decoration_charges', 10, 2)->default(0);
            $table->decimal('other_charges', 10, 2)->default(0);
            $table->decimal('total_amount', 12, 2)->default(0);
            $table->decimal('paid_amount', 12, 2)->default(0);
            $table->string('status', 30)->default('pending');
            $table->json('packages')->nullable();
            $table->text('special_requests')->nullable();
            $table->timestamps();

            $table->index(['hotel_id', 'event_date', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('event_bookings');
    }
};
