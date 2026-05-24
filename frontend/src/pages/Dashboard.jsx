import { useAuth } from '../context';
import { Card, CardContent } from '../components/ui';
import { Users, GraduationCap, BookOpen, DollarSign, Calendar, Building2 } from 'lucide-react';

export default function Dashboard() {
  const { user, school, isSuperAdmin, userType } = useAuth();

  if (isSuperAdmin) {
    return <SuperAdminDashboard />;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Welcome back, {user?.full_name || user?.username}</p>
      </div>

      {userType === 'admin' && <AdminDashboard />}
      {userType === 'teacher' && <TeacherDashboard />}
      {userType === 'student' && <StudentDashboard />}
      {(userType === 'accountant_fee' || userType === 'accountant_salary') && <AccountantDashboard />}
      {userType === 'librarian' && <LibrarianDashboard />}
    </div>
  );
}

function SuperAdminDashboard() {
  const stats = [
    { label: 'Total Schools', value: '-', icon: Building2, color: 'text-blue-600' },
    { label: 'Active Users', value: '-', icon: Users, color: 'text-green-600' },
    { label: 'Subscriptions', value: '-', icon: DollarSign, color: 'text-yellow-600' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Super Admin Dashboard</h1>
        <p className="text-slate-600">Manage all schools and system settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-slate-100 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent>
          <p className="text-slate-600">Navigate to Schools to manage registered schools.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminDashboard() {
  const stats = [
    { label: 'Total Students', value: '-', icon: Users, color: 'text-blue-600' },
    { label: 'Total Teachers', value: '-', icon: GraduationCap, color: 'text-green-600' },
    { label: 'Total Classes', value: '-', icon: BookOpen, color: 'text-purple-600' },
    { label: 'Fee Collection', value: '-', icon: DollarSign, color: 'text-yellow-600' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-slate-100 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TeacherDashboard() {
  const stats = [
    { label: 'My Classes', value: '-', icon: BookOpen, color: 'text-blue-600' },
    { label: 'Total Students', value: '-', icon: Users, color: 'text-green-600' },
    { label: 'Pending Homework', value: '-', icon: Calendar, color: 'text-yellow-600' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-slate-100 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <Card>
        <CardContent>
          <h3 className="font-medium text-slate-900 mb-2">Your Profile</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-500">Name:</span>
              <span className="ml-2 text-slate-900">{user?.full_name}</span>
            </div>
            <div>
              <span className="text-slate-500">Email:</span>
              <span className="ml-2 text-slate-900">{user?.email}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="text-center">
            <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">Attendance</p>
            <p className="text-xl font-semibold text-slate-900">-</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <BookOpen className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">Pending Homework</p>
            <p className="text-xl font-semibold text-slate-900">-</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <DollarSign className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">Fee Due</p>
            <p className="text-xl font-semibold text-slate-900">-</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AccountantDashboard() {
  const { userType } = useAuth();
  const isFeeAccountant = userType === 'accountant_fee';

  const stats = isFeeAccountant
    ? [
        { label: 'Total Collection', value: '-', icon: DollarSign, color: 'text-green-600' },
        { label: 'Pending Fees', value: '-', icon: DollarSign, color: 'text-red-600' },
        { label: 'Students', value: '-', icon: Users, color: 'text-blue-600' },
      ]
    : [
        { label: 'Salaries Paid', value: '-', icon: DollarSign, color: 'text-green-600' },
        { label: 'Pending Salaries', value: '-', icon: DollarSign, color: 'text-yellow-600' },
        { label: 'Staff Count', value: '-', icon: Users, color: 'text-blue-600' },
      ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-slate-100 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function LibrarianDashboard() {
  const stats = [
    { label: 'Total Books', value: '-', icon: BookOpen, color: 'text-blue-600' },
    { label: 'Books Issued', value: '-', icon: BookOpen, color: 'text-yellow-600' },
    { label: 'Overdue Books', value: '-', icon: BookOpen, color: 'text-red-600' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-slate-100 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
