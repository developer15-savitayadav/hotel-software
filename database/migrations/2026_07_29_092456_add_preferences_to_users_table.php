<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('first_name', 100)->nullable()->after('name');
            $table->string('last_name', 100)->nullable()->after('first_name');
            $table->string('country', 100)->nullable()->after('phone');
            $table->boolean('email_notifications')->default(true)->after('last_login_at');
            $table->boolean('sms_notifications')->default(false)->after('email_notifications');
            $table->boolean('push_notifications')->default(true)->after('sms_notifications');
            $table->boolean('marketing_emails')->default(false)->after('push_notifications');
            $table->boolean('booking_confirmations')->default(true)->after('marketing_emails');
            $table->boolean('special_offers')->default(false)->after('booking_confirmations');
            $table->boolean('loyalty_program')->default(true)->after('special_offers');
            $table->string('room_type_preference', 100)->nullable()->after('loyalty_program');
            $table->string('pillow_type', 100)->nullable()->after('room_type_preference');
            $table->boolean('extra_beds')->default(false)->after('pillow_type');
            $table->boolean('airport_transfer')->default(false)->after('extra_beds');
            $table->string('dietary_preferences', 500)->nullable()->after('airport_transfer');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'first_name', 'last_name', 'country',
                'email_notifications', 'sms_notifications', 'push_notifications',
                'marketing_emails', 'booking_confirmations', 'special_offers',
                'loyalty_program', 'room_type_preference', 'pillow_type',
                'extra_beds', 'airport_transfer', 'dietary_preferences',
            ]);
        });
    }
};
