<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Update existing role values first
            DB::statement("UPDATE users SET role = 'patient' WHERE role = 'pasien'");
            DB::statement("UPDATE users SET role = 'doctor' WHERE role = 'dokter'");

            // Drop and recreate the role column with correct enum values
            $table->dropColumn('role');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['patient', 'doctor', 'admin'])->default('patient')->after('password');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Update role values back to Indonesian
            DB::statement("UPDATE users SET role = 'pasien' WHERE role = 'patient'");
            DB::statement("UPDATE users SET role = 'dokter' WHERE role = 'doctor'");

            // Drop and recreate the role column with old enum values
            $table->dropColumn('role');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['pasien', 'dokter', 'admin'])->after('password');
        });
    }
};
