import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ClerkProvider, AuthenticateWithRedirectCallback } from "@clerk/clerk-react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { SettingsProvider } from "@/contexts/SettingsContext";

// Layouts
import StudentLayout from "@/layouts/StudentLayout";
import TeacherLayout from "@/layouts/TeacherLayout";

// Student Pages
import LandingPage from "@/pages/LandingPage";
import StudentHome from "@/pages/StudentHome";
import StoryReader from "@/pages/StoryReader";
import StoryList from "@/pages/StoryList";
import QuizEngine from "@/pages/QuizEngine";
import AchievementsPage from "@/pages/AchievementsPage";
import StudentProfile from "@/pages/StudentProfile";
import StudentSettings from "@/pages/StudentSettings";
import SignupPage from "@/pages/SignupPage";
import LoginPage from "@/pages/LoginPage";

// Teacher Pages
import TeacherLogin from "@/pages/TeacherLogin";
import TeacherDashboard from "@/pages/TeacherDashboard";
import TeacherAnalytics from "@/pages/TeacherAnalytics";
import TeacherStudents from "@/pages/TeacherStudents";
import TeacherContentStudio from "@/pages/TeacherContentStudio";
import TeacherSchedule from "@/pages/TeacherSchedule";
import TeacherMessages from "@/pages/TeacherMessages";
import TeacherReports from "@/pages/TeacherReports";
import TeacherSettings from "@/pages/TeacherSettings";

// Common
import NotFound from "@/pages/not-found";


function StudentRoutes() {
  return (
    <StudentLayout>
      <Routes>
        <Route path="/" element={<StudentHome />} />
        <Route path="/learn" element={<StoryList />} />
        <Route path="/stories/:id" element={<StoryReader />} />
        <Route path="/quiz/:id" element={<QuizEngine />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/profile" element={<StudentProfile />} />
        <Route path="/settings" element={<StudentSettings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </StudentLayout>
  );
}

function TeacherRoutes() {
  return (
    <TeacherLayout>
      <Routes>
        <Route path="/" element={<TeacherDashboard />} />
        <Route path="/analytics" element={<TeacherAnalytics />} />
        <Route path="/students" element={<TeacherStudents />} />
        <Route path="/content" element={<TeacherContentStudio />} />
        <Route path="/schedule" element={<TeacherSchedule />} />
        <Route path="/messages" element={<TeacherMessages />} />
        <Route path="/reports" element={<TeacherReports />} />
        <Route path="/settings" element={<TeacherSettings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TeacherLayout>
  );
}

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/sso-callback" element={<AuthenticateWithRedirectCallback />} />

        {/* Student Routes */}
        <Route path="/student/*" element={<StudentRoutes />} />

        {/* Teacher Routes */}
        <Route path="/teacher/login" element={<TeacherLogin />} />
        <Route path="/teacher/*" element={<TeacherRoutes />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY} afterSignOutUrl="/">
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <SettingsProvider>
            <Router />
          </SettingsProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

export default App;
