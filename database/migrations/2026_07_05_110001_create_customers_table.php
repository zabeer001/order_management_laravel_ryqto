<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('name')->index();
            $table->text('address')->nullable();
            $table->text('delivery_address')->nullable();
            $table->string('mobile')->nullable()->index();
            $table->string('email')->nullable()->index();
            $table->string('bin_vat_number')->nullable()->index();
            $table->string('contact_person')->nullable()->index();
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
