import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./features/auth/Login";
import Dashboard from "./features/dashboard/Dashboard";
import PreJoin from "./features/meeting/PreJoin";
import MeetingRoom from "./features/meeting/MeetingRoom";
import Chat from "./features/chat/Chat";
import Calendar from "./features/calendar/Calendar";
import Recordings from "./features/recordings/Recordings";
import Settings from "./features/settings/Settings";

import ProtectedRoute from "./app/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      {/* Always start at login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Pre-join (camera/mic permission screen) */}
      <Route
        path="/prejoin"
        element={
          <ProtectedRoute>
            <PreJoin />
          </ProtectedRoute>
        }
      />

      {/* Actual meeting room */}
      <Route
        path="/meeting"
        element={
          <ProtectedRoute>
            <MeetingRoom />
          </ProtectedRoute>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <Chat />
          </ProtectedRoute>
        }
      />

      <Route
        path="/calendar"
        element={
          <ProtectedRoute>
            <Calendar />
          </ProtectedRoute>
        }
      />

      <Route
        path="/recordings"
        element={
          <ProtectedRoute>
            <Recordings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
