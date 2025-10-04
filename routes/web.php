<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

// Admin routes
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');

    // Doctors
    Route::resource('doctors', App\Http\Controllers\Admin\DoctorController::class);

    // Patients
    Route::resource('patients', App\Http\Controllers\Admin\PatientController::class);

    // Schedules
    Route::resource('schedules', App\Http\Controllers\Admin\ScheduleController::class);
    Route::get('schedules/available/{doctor_id}', [App\Http\Controllers\Admin\ConsultationController::class, 'getAvailableSchedules'])
        ->name('schedules.available');

    // Consultations
    Route::resource('consultations', App\Http\Controllers\Admin\ConsultationController::class);
});

// Doctor routes
Route::middleware(['auth', 'verified', 'doctor'])->prefix('doctor')->name('doctor.')->group(function () {
    Route::get('/', [App\Http\Controllers\Doctor\DashboardController::class, 'index'])->name('dashboard');
});

// Patient routes
Route::middleware(['auth', 'verified', 'patient'])->prefix('patient')->name('patient.')->group(function () {
    Route::get('/', [App\Http\Controllers\Patient\DashboardController::class, 'index'])->name('dashboard');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
