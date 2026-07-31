<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('inventory_items', function (Blueprint $table) {
            $table->renameColumn('quantity', 'current_stock');
            $table->renameColumn('unit_price', 'cost_price');
            $table->integer('reorder_point')->default(0)->after('maximum_stock');
            $table->text('description')->nullable()->after('category');
        });
    }

    public function down(): void
    {
        Schema::table('inventory_items', function (Blueprint $table) {
            $table->dropColumn('description');
            $table->dropColumn('reorder_point');
            $table->renameColumn('current_stock', 'quantity');
            $table->renameColumn('cost_price', 'unit_price');
        });
    }
};
