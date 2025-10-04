<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Doctor;
use App\Models\Patient;
use App\Models\Schedule;
use App\Models\Consultation;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index()
    {
        $stats = [
            'total_doctors' => Doctor::count(),
            'total_patients' => Patient::count(),
            'total_schedules' => Schedule::count(),
            'total_consultations' => Consultation::count(),
            'pending_consultations' => Consultation::where('status', 'scheduled')->count(),
            'completed_consultations' => Consultation::where('status', 'completed')->count(),
            'canceled_consultations' => Consultation::where('status', 'canceled')->count(),
            'available_schedules' => Schedule::where('status', 'available')
                ->where('date', '>=', Carbon::today())
                ->count(),
        ];

        // Recent consultations
        $recentConsultations = Consultation::with(['patient.user', 'doctor.user'])
            ->latest()
            ->take(5)
            ->get();

        // Upcoming schedules
        $upcomingSchedules = Schedule::with(['doctor.user'])
            ->where('date', '>=', Carbon::today())
            ->where('status', 'available')
            ->orderBy('date')
            ->orderBy('start_time')
            ->take(5)
            ->get();

        // Monthly consultation stats (last 6 months)
        $monthlyStats = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = Carbon::now()->subMonths($i);
            $monthlyStats[] = [
                'month' => $month->format('M Y'),
                'consultations' => Consultation::whereYear('booking_date', $month->year)
                    ->whereMonth('booking_date', $month->month)
                    ->count(),
            ];
        }

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentConsultations' => $recentConsultations,
            'upcomingSchedules' => $upcomingSchedules,
            'monthlyStats' => $monthlyStats,
        ]);
    }
}
