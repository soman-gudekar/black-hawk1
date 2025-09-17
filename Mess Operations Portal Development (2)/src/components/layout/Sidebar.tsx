import React from 'react';
import { Button } from '../ui/button';
import { 
  Home, 
  Utensils, 
  ShoppingCart, 
  DollarSign, 
  Package, 
  BarChart3, 
  Bell, 
  User,
  Calendar,
  Receipt,
  BookOpen,
  CheckSquare
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const { user } = useAuth();

  const studentMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'menu', label: 'Today\'s Menu', icon: Utensils },
    { id: 'orders', label: 'My Orders', icon: ShoppingCart },
    { id: 'bills', label: 'My Bills', icon: Receipt },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'rules', label: 'Mess Rules', icon: BookOpen },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const managerMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'menu-management', label: 'Menu Management', icon: Utensils },
    { id: 'orders', label: 'All Orders', icon: ShoppingCart },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'billing', label: 'Billing', icon: DollarSign },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'rules', label: 'Mess Rules', icon: BookOpen },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const menuItems = user?.role === 'manager' ? managerMenuItems : studentMenuItems;

  return (
    <aside className="w-64 bg-white border-r h-full">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activeTab === item.id ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => onTabChange(item.id)}
            >
              <Icon className="mr-2 h-4 w-4" />
              {item.label}
            </Button>
          );
        })}
      </nav>
    </aside>
  );
};