<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Add indexes for users table
        Schema::table('users', function (Blueprint $table) {
            $table->index('role');
            $table->index('email_verified_at');
        });

        // Add indexes for doctors table
        Schema::table('doctors', function (Blueprint $table) {
            $table->index('specialization');
            $table->index('license_number');
        });

        // Add indexes for patients table
        Schema::table('patients', function (Blueprint $table) {
            $table->index('medical_record_number');
            $table->index('birth_date');
        });

        // Add indexes for schedules table
        Schema::table('schedules', function (Blueprint $table) {
            $table->index('date');
            $table->index('status');
            $table->index(['date', 'status']); // Compound index for common queries
            $table->index(['doctor_id', 'date']); // Compound index for doctor schedules by date
        });

        // Add indexes for consultations table
        Schema::table('consultations', function (Blueprint $table) {
            $table->index('booking_date');
            $table->index('status');
            $table->index(['patient_id', 'status']); // Compound index for patient consultations
            $table->index(['doctor_id', 'booking_date']); // Compound index for doctor consultations by date
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Drop indexes for users table
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['role']);
            $table->dropIndex(['email_verified_at']);
        });

        // Drop indexes for doctors table
        Schema::table('doctors', function (Blueprint $table) {
            $table->dropIndex(['specialization']);
            $table->dropIndex(['license_number']);
        });

        // Drop indexes for patients table
        Schema::table('patients', function (Blueprint $table) {
            $table->dropIndex(['medical_record_number']);
            $table->dropIndex(['birth_date']);
        });

        // Drop indexes for schedules table
        Schema::table('schedules', function (Blueprint $table) {
            $table->dropIndex(['date']);
            $table->dropIndex(['status']);
            $table->dropIndex(['date', 'status']);
            $table->dropIndex(['doctor_id', 'date']);
        });

        // Drop indexes for consultations table
        Schema::table('consultations', function (Blueprint $table) {
            $table->dropIndex(['booking_date']);
            $table->dropIndex(['status']);
            $table->dropIndex(['patient_id', 'status']);
            $table->dropIndex(['doctor_id', 'booking_date']);
        });
    }
};
