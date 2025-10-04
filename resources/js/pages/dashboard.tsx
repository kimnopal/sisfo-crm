import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    Activity,
    Calendar,
    CheckCircle,
    Clock,
    Database,
    Edit,
    Eye,
    FileText,
    Plus,
    Settings,
    TrendingUp,
    UserPlus,
    Users,
    XCircle,
} from 'lucide-react';

// Component untuk Admin Dashboard
function AdminDashboard({
    stats,
    recentConsultations,
    upcomingSchedules,
}: any) {
    return (
        <>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Admin Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Kelola seluruh sistem CRM dan monitor aktivitas real-time
                </p>
            </div>

            {/* Quick Actions */}
            <div className="mb-6">
                <h2 className="mb-3 text-lg font-semibold">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    <Button
                        asChild
                        variant="outline"
                        className="h-12 justify-start gap-2"
                    >
                        <Link href="/admin/doctors/create">
                            <Plus className="h-4 w-4" />
                            Tambah Dokter
                        </Link>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="h-12 justify-start gap-2"
                    >
                        <Link href="/admin/patients/create">
                            <Plus className="h-4 w-4" />
                            Tambah Pasien
                        </Link>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="h-12 justify-start gap-2"
                    >
                        <Link href="/admin/schedules/create">
                            <Plus className="h-4 w-4" />
                            Buat Jadwal
                        </Link>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="h-12 justify-start gap-2"
                    >
                        <Link href="/admin/consultations/create">
                            <Plus className="h-4 w-4" />
                            Buat Konsultasi
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Admin Stats Cards */}
            <div className="mb-6 grid auto-rows-min gap-4 md:grid-cols-4">
                <Card className="cursor-pointer transition-shadow hover:shadow-md">
                    <Link href="/admin/doctors" className="block">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-medium text-muted-foreground">
                                        Total Doctors
                                    </h3>
                                    <div className="text-2xl font-bold">
                                        {stats?.total_doctors || 0}
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Klik untuk kelola
                                    </p>
                                </div>
                                <Users className="h-8 w-8 text-blue-600" />
                            </div>
                        </CardContent>
                    </Link>
                </Card>

                <Card className="cursor-pointer transition-shadow hover:shadow-md">
                    <Link href="/admin/patients" className="block">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-medium text-muted-foreground">
                                        Total Patients
                                    </h3>
                                    <div className="text-2xl font-bold">
                                        {stats?.total_patients || 0}
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Klik untuk kelola
                                    </p>
                                </div>
                                <UserPlus className="h-8 w-8 text-green-600" />
                            </div>
                        </CardContent>
                    </Link>
                </Card>

                <Card className="cursor-pointer transition-shadow hover:shadow-md">
                    <Link href="/admin/consultations" className="block">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-medium text-muted-foreground">
                                        Total Consultations
                                    </h3>
                                    <div className="text-2xl font-bold">
                                        {stats?.total_consultations || 0}
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Klik untuk kelola
                                    </p>
                                </div>
                                <FileText className="h-8 w-8 text-purple-600" />
                            </div>
                        </CardContent>
                    </Link>
                </Card>

                <Card className="cursor-pointer transition-shadow hover:shadow-md">
                    <Link href="/admin/schedules" className="block">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-medium text-muted-foreground">
                                        Available Schedules
                                    </h3>
                                    <div className="text-2xl font-bold">
                                        {stats?.available_schedules || 0}
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Klik untuk kelola
                                    </p>
                                </div>
                                <Calendar className="h-8 w-8 text-orange-600" />
                            </div>
                        </CardContent>
                    </Link>
                </Card>
            </div>

            {/* Data Management Section */}
            <div className="mb-6">
                <h2 className="mb-3 text-lg font-semibold">Data Management</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium">
                                <Database className="h-4 w-4" />
                                Manage Doctors
                            </CardTitle>
                            <CardDescription>
                                Kelola data dokter dan spesialisasi
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" asChild>
                                    <Link href="/admin/doctors">
                                        <Eye className="mr-1 h-3 w-3" />
                                        Lihat
                                    </Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href="/admin/doctors/create">
                                        <Plus className="mr-1 h-3 w-3" />
                                        Tambah
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium">
                                <Database className="h-4 w-4" />
                                Manage Patients
                            </CardTitle>
                            <CardDescription>
                                Kelola data pasien dan riwayat medis
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" asChild>
                                    <Link href="/admin/patients">
                                        <Eye className="mr-1 h-3 w-3" />
                                        Lihat
                                    </Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href="/admin/patients/create">
                                        <Plus className="mr-1 h-3 w-3" />
                                        Tambah
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium">
                                <Database className="h-4 w-4" />
                                Manage Schedules
                            </CardTitle>
                            <CardDescription>
                                Atur jadwal dokter dan ketersediaan
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" asChild>
                                    <Link href="/admin/schedules">
                                        <Eye className="mr-1 h-3 w-3" />
                                        Lihat
                                    </Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href="/admin/schedules/create">
                                        <Plus className="mr-1 h-3 w-3" />
                                        Tambah
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium">
                                <Database className="h-4 w-4" />
                                Manage Consultations
                            </CardTitle>
                            <CardDescription>
                                Monitor dan kelola konsultasi
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" asChild>
                                    <Link href="/admin/consultations">
                                        <Eye className="mr-1 h-3 w-3" />
                                        Lihat
                                    </Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href="/admin/consultations/create">
                                        <Plus className="mr-1 h-3 w-3" />
                                        Tambah
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Admin Activity */}
            <div className="grid auto-rows-min gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Activity className="h-5 w-5" />
                            Recent Consultations
                        </CardTitle>
                        <CardDescription>
                            Konsultasi terbaru dalam sistem
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {recentConsultations &&
                            recentConsultations.length > 0 ? (
                                recentConsultations
                                    .slice(0, 5)
                                    .map((consultation: any) => (
                                        <div
                                            key={consultation.id}
                                            className="group flex items-center space-x-4 rounded-lg p-3 hover:bg-muted/50"
                                        >
                                            <div className="flex-shrink-0">
                                                {consultation.status ===
                                                    'completed' && (
                                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                                )}
                                                {consultation.status ===
                                                    'pending' && (
                                                    <Clock className="h-5 w-5 text-yellow-600" />
                                                )}
                                                {consultation.status ===
                                                    'canceled' && (
                                                    <XCircle className="h-5 w-5 text-red-600" />
                                                )}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-medium">
                                                    {consultation.patient?.user
                                                        ?.name ||
                                                        'Unknown Patient'}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Dr.{' '}
                                                    {consultation.doctor?.user
                                                        ?.name ||
                                                        'Unknown Doctor'}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="text-xs text-muted-foreground">
                                                    {consultation.booking_date}
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                                                    asChild
                                                >
                                                    <Link
                                                        href={`/admin/consultations/${consultation.id}`}
                                                    >
                                                        <Edit className="h-3 w-3" />
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    ))
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    No recent consultations
                                </p>
                            )}
                        </div>
                        <div className="mt-4 border-t pt-4">
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/admin/consultations">
                                    Lihat Semua Konsultasi
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            System Overview
                        </CardTitle>
                        <CardDescription>
                            Ringkasan statistik sistem
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
                                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    Pending Consultations
                                </span>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium">
                                        {stats?.pending_consultations || 0}
                                    </span>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-6 w-6 p-0"
                                        asChild
                                    >
                                        <Link href="/admin/consultations?status=pending">
                                            <Eye className="h-3 w-3" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                            <div className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
                                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <CheckCircle className="h-4 w-4" />
                                    Completed Today
                                </span>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium">
                                        {stats?.completed_consultations || 0}
                                    </span>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-6 w-6 p-0"
                                        asChild
                                    >
                                        <Link href="/admin/consultations?status=completed">
                                            <Eye className="h-3 w-3" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                            <div className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
                                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <XCircle className="h-4 w-4" />
                                    Canceled
                                </span>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium">
                                        {stats?.canceled_consultations || 0}
                                    </span>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-6 w-6 p-0"
                                        asChild
                                    >
                                        <Link href="/admin/consultations?status=canceled">
                                            <Eye className="h-3 w-3" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 border-t pt-4">
                            <div className="grid grid-cols-2 gap-2">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href="/admin">
                                        <Settings className="mr-1 h-3 w-3" />
                                        Settings
                                    </Link>
                                </Button>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href="/admin/reports">
                                        <FileText className="mr-1 h-3 w-3" />
                                        Reports
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

// Component untuk Doctor Dashboard
function DoctorDashboard() {
    return (
        <>
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Doctor Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Welcome to your doctor dashboard. Manage your schedules and
                    consultations here.
                </p>
            </div>

            <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="p-4">
                        <h3 className="mb-2 text-lg font-semibold">
                            Today's Appointments
                        </h3>
                        <p className="text-2xl font-bold text-blue-600">0</p>
                    </div>
                </div>
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="p-4">
                        <h3 className="mb-2 text-lg font-semibold">
                            This Week
                        </h3>
                        <p className="text-2xl font-bold text-green-600">0</p>
                    </div>
                </div>
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="p-4">
                        <h3 className="mb-2 text-lg font-semibold">
                            Total Patients
                        </h3>
                        <p className="text-2xl font-bold text-purple-600">0</p>
                    </div>
                </div>
            </div>

            <div className="relative min-h-[50vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                <div className="p-6">
                    <h3 className="mb-4 text-lg font-semibold">
                        Recent Activity
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        No recent activity to show.
                    </p>
                </div>
            </div>
        </>
    );
}

// Component untuk Patient Dashboard
function PatientDashboard() {
    return (
        <>
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Patient Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Welcome to your patient portal. View your appointments and
                    medical history here.
                </p>
            </div>

            <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="p-4">
                        <h3 className="mb-2 text-lg font-semibold">
                            Upcoming Appointments
                        </h3>
                        <p className="text-2xl font-bold text-blue-600">0</p>
                    </div>
                </div>
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="p-4">
                        <h3 className="mb-2 text-lg font-semibold">
                            Past Appointments
                        </h3>
                        <p className="text-2xl font-bold text-green-600">0</p>
                    </div>
                </div>
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="p-4">
                        <h3 className="mb-2 text-lg font-semibold">
                            Prescriptions
                        </h3>
                        <p className="text-2xl font-bold text-purple-600">0</p>
                    </div>
                </div>
            </div>

            <div className="relative min-h-[50vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                <div className="p-6">
                    <h3 className="mb-4 text-lg font-semibold">
                        Medical History
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        No medical history to show.
                    </p>
                </div>
            </div>
        </>
    );
}

// Component untuk Default Dashboard (ketika belum ada role atau role tidak dikenali)
function DefaultDashboard() {
    return (
        <>
            <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
                <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
            <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
            </div>
        </>
    );
}

export default function Dashboard(props: any) {
    const { auth } = usePage<SharedData>().props;
    const user = auth.user;

    // Tentukan dashboard title berdasarkan role
    const getDashboardTitle = () => {
        switch (user?.role) {
            case 'admin':
                return 'Admin Dashboard';
            case 'doctor':
                return 'Doctor Dashboard';
            case 'patient':
                return 'Patient Dashboard';
            default:
                return 'Dashboard';
        }
    };

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: getDashboardTitle(),
            href: dashboard().url,
        },
    ];

    // Render dashboard content berdasarkan role
    const renderDashboardContent = () => {
        if (!user?.role) {
            return <DefaultDashboard />;
        }

        switch (user.role) {
            case 'admin':
                return (
                    <AdminDashboard
                        stats={props.stats}
                        recentConsultations={props.recentConsultations}
                        upcomingSchedules={props.upcomingSchedules}
                    />
                );
            case 'doctor':
                return <DoctorDashboard />;
            case 'patient':
                return <PatientDashboard />;
            default:
                return <DefaultDashboard />;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={getDashboardTitle()} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {renderDashboardContent()}
            </div>
        </AppLayout>
    );
}
