<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Show the registration page.
     */
    public function create(): Response
    {
        return Inertia::render('auth/register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'birth_date' => 'required|date|before:today',
            'address' => 'nullable|string|max:500',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'patient', // Automatically set role as patient
        ]);

        // Create patient profile
        $user->patient()->create([
            'medical_record_number' => $this->generateMedicalRecordNumber(),
            'birth_date' => $request->birth_date,
            'address' => $request->address,
        ]);

        event(new Registered($user));

        Auth::login($user);

        $request->session()->regenerate();

        return redirect()->intended(route('dashboard', absolute: false));
    }

    /**
     * Generate a unique medical record number.
     */
    private function generateMedicalRecordNumber(): string
    {
        do {
            // Generate MRN format: MR + year + 6-digit random number
            $mrn = 'MR' . date('Y') . str_pad(random_int(1, 999999), 6, '0', STR_PAD_LEFT);
        } while (Patient::where('medical_record_number', $mrn)->exists());

        return $mrn;
    }
}
