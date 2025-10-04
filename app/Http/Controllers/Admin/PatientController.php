<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class PatientController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $patients = Patient::with('user')
            ->when($request->search, function ($query, $search) {
                $query->whereHas('user', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                })->orWhere('medical_record_number', 'like', "%{$search}%")
                    ->orWhere('address', 'like', "%{$search}%");
            })
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Patients/Index', [
            'patients' => $patients,
            'filters' => [
                'search' => $request->search,
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Patients/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'medical_record_number' => 'required|string|max:50|unique:patients',
            'birth_date' => 'required|date|before:today',
            'address' => 'nullable|string',
        ]);

        // Create user first
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'patient',
        ]);

        // Create patient profile
        Patient::create([
            'user_id' => $user->id,
            'medical_record_number' => $request->medical_record_number,
            'birth_date' => $request->birth_date,
            'address' => $request->address,
        ]);

        return redirect()->route('admin.patients.index')
            ->with('success', 'Patient berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Patient $patient)
    {
        $patient->load(['user', 'consultations.doctor.user', 'consultations.schedule']);

        return Inertia::render('Admin/Patients/Show', [
            'patient' => $patient,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Patient $patient)
    {
        $patient->load('user');

        return Inertia::render('Admin/Patients/Edit', [
            'patient' => $patient,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Patient $patient)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($patient->user->id)],
            'password' => 'nullable|string|min:8|confirmed',
            'medical_record_number' => ['required', 'string', 'max:50', Rule::unique('patients')->ignore($patient->id)],
            'birth_date' => 'required|date|before:today',
            'address' => 'nullable|string',
        ]);

        // Update user
        $userData = [
            'name' => $request->name,
            'email' => $request->email,
        ];

        if ($request->password) {
            $userData['password'] = Hash::make($request->password);
        }

        $patient->user->update($userData);

        // Update patient profile
        $patient->update([
            'medical_record_number' => $request->medical_record_number,
            'birth_date' => $request->birth_date,
            'address' => $request->address,
        ]);

        return redirect()->route('admin.patients.index')
            ->with('success', 'Patient berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Patient $patient)
    {
        $patient->user->delete(); // This will cascade delete the patient

        return redirect()->route('admin.patients.index')
            ->with('success', 'Patient berhasil dihapus.');
    }
}
