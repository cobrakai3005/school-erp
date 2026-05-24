import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AppProvider } from './context';
import { Layout } from './components/layout';
import {
  Login,
  Dashboard,
  Students,
  Teachers,
  Classes,
  Schools,
  Attendance,
  Fees,
  Exams,
  Library,
  Homework,
  Salary,
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="teachers" element={<Teachers />} />
              <Route path="classes" element={<Classes />} />
              <Route path="schools" element={<Schools />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="fees" element={<Fees />} />
              <Route path="exams" element={<Exams />} />
              <Route path="library" element={<Library />} />
              <Route path="homework" element={<Homework />} />
              <Route path="salary" element={<Salary />} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
