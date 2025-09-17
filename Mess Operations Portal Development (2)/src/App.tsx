import React, { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { LoginForm } from "./components/auth/LoginForm";
import { SignupForm } from "./components/auth/SignupForm";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import { StudentDashboard } from "./components/dashboard/StudentDashboard";
import { ManagerDashboard } from "./components/dashboard/ManagerDashboard";
import { MenuManagement } from "./components/features/MenuManagement";
import { TodayMenu } from "./components/features/TodayMenu";
import { OrdersView } from "./components/features/OrdersView";
import { InventoryManagement } from "./components/features/InventoryManagement";
import { MessRules } from "./components/features/MessRules";
import { ProfileManagement } from "./components/features/ProfileManagement";
import { BillsManagement } from "./components/features/BillsManagement";
import { AttendanceManagement } from "./components/features/AttendanceManagement";
import { Toaster } from "./components/ui/sonner";
import { Loader2 } from "lucide-react";

const AuthenticatedApp: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return user?.role === "manager" ? (
          <ManagerDashboard />
        ) : (
          <StudentDashboard />
        );
      case "menu":
        return <TodayMenu />;
      case "menu-management":
        return user?.role === "manager" ? (
          <MenuManagement />
        ) : (
          <StudentDashboard />
        );
      case "orders":
        return <OrdersView />;
      case "inventory":
        return user?.role === "manager" ? (
          <InventoryManagement />
        ) : (
          <StudentDashboard />
        );
      case "rules":
        return <MessRules />;
      case "bills":
        return <BillsManagement />;
      case "billing":
        return user?.role === "manager" ? (
          <BillsManagement />
        ) : (
          <StudentDashboard />
        );
      case "attendance":
        return <AttendanceManagement />;
      case "analytics":
        return (
          <div className="p-8 text-center">
            Analytics feature coming soon...
          </div>
        );
      case "notifications":
        return (
          <div className="p-8 text-center">
            Notifications feature coming soon...
          </div>
        );
      case "profile":
        return <ProfileManagement />;
      default:
        return user?.role === "manager" ? (
          <ManagerDashboard />
        ) : (
          <StudentDashboard />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

const AuthApp: React.FC = () => {
  const { user, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <AuthenticatedApp />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-2">
            MessPortal
          </h1>
          <p className="text-gray-600">
            Complete Mess Management Solution
          </p>
        </div>

        {isLogin ? (
          <LoginForm onToggleMode={() => setIsLogin(false)} />
        ) : (
          <SignupForm onToggleMode={() => setIsLogin(true)} />
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Demo Accounts:</p>
          <p>Manager: manager@demo.com / password123</p>
          <p>Student: student@demo.com / password123</p>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AuthApp />
      <Toaster position="top-right" />
    </AuthProvider>
  );
};

export default App;