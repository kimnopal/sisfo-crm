<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Consultation;
use App\Models\Doctor;
use App\Models\Patient;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ConsultationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $consultations = Consultation::with(['patient.user', 'doctor.user', 'schedule'])
            ->when($request->search, function ($query, $search) {
                $query->whereHas('patient.user', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                })->orWhereHas('doctor.user', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                })->orWhere('status', 'like', "%{$search}%");
            })
            ->when($request->status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->when($request->doctor_id, function ($query, $doctorId) {
                $query->where('doctor_id', $doctorId);
            })
            ->when($request->patient_id, function ($query, $patientId) {
                $query->where('patient_id', $patientId);
            })
            ->orderBy('booking_date', 'desc')
            ->paginate(10)
            ->withQueryString();

        $doctors = Doctor::with('user')->get();
        $patients = Patient::with('user')->get();

        return Inertia::render('Admin/Consultations/Index', [
            'consultations' => $consultations,
            'doctors' => $doctors,
            'patients' => $patients,
            'filters' => [
                'search' => $request->search,
                'status' => $request->status,
                'doctor_id' => $request->doctor_id,
                'patient_id' => $request->patient_id,
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $doctors = Doctor::with('user')->get();
        $patients = Patient::with('user')->get();

        return Inertia::render('Admin/Consultations/Create', [
            'doctors' => $doctors,
            'patients' => $patients,
        ]);
    }

    /**
     * Get available schedules for a doctor on a specific date
     */
    public function getAvailableSchedules(Request $request)
    {
        $schedules = Schedule::where('doctor_id', $request->doctor_id)
            ->where('date', $request->date)
            ->where('status', 'available')
            ->get();

        return response()->json($schedules);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'doctor_id' => 'required|exists:doctors,id',
            'schedule_id' => 'required|exists:schedules,id',
            'booking_date' => 'required|date',
            'consultation_notes' => 'nullable|string',
            'status' => 'required|in:scheduled,completed,canceled',
        ]);

        // Verify schedule belongs to doctor and is available
        $schedule = Schedule::where('id', $request->schedule_id)
            ->where('doctor_id', $request->doctor_id)
            ->where('status', 'available')
            ->first();

        if (!$schedule) {
            return back()->withErrors(['schedule_id' => 'Jadwal tidak valid atau tidak tersedia.']);
        }

        // Create consultation
        $consultation = Consultation::create($request->all());

        // Update schedule status to booked
        $schedule->update(['status' => 'booked']);

        return redirect()->route('admin.consultations.index')
            ->with('success', 'Konsultasi berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Consultation $consultation)
    {
        $consultation->load(['patient.user', 'doctor.user', 'schedule']);

        return Inertia::render('Admin/Consultations/Show', [
            'consultation' => $consultation,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Consultation $consultation)
    {
        $consultation->load(['patient.user', 'doctor.user', 'schedule']);
        $doctors = Doctor::with('user')->get();
        $patients = Patient::with('user')->get();

        return Inertia::render('Admin/Consultations/Edit', [
            'consultation' => $consultation,
            'doctors' => $doctors,
            'patients' => $patients,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Consultation $consultation)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'doctor_id' => 'required|exists:doctors,id',
            'schedule_id' => 'required|exists:schedules,id',
            'booking_date' => 'required|date',
            'consultation_notes' => 'nullable|string',
            'status' => 'required|in:scheduled,completed,canceled',
        ]);

        $oldScheduleId = $consultation->schedule_id;
        $newScheduleId = $request->schedule_id;

        // If schedule changed
        if ($oldScheduleId != $newScheduleId) {
            // Verify new schedule belongs to doctor and is available
            $newSchedule = Schedule::where('id', $newScheduleId)
                ->where('doctor_id', $request->doctor_id)
                ->where('status', 'available')
                ->first();

            if (!$newSchedule) {
                return back()->withErrors(['schedule_id' => 'Jadwal tidak valid atau tidak tersedia.']);
            }

            // Update old schedule to available
            Schedule::find($oldScheduleId)->update(['status' => 'available']);

            // Update new schedule to booked
            $newSchedule->update(['status' => 'booked']);
        }

        // If consultation is canceled, make schedule available
        if ($request->status === 'canceled') {
            Schedule::find($consultation->schedule_id)->update(['status' => 'available']);
        }

        $consultation->update($request->all());

        return redirect()->route('admin.consultations.index')
            ->with('success', 'Konsultasi berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Consultation $consultation)
    {
        // Make schedule available again
        $consultation->schedule->update(['status' => 'available']);

        $consultation->delete();

        return redirect()->route('admin.consultations.index')
            ->with('success', 'Konsultasi berhasil dihapus.');
    }
}
