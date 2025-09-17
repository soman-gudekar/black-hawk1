import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Calendar, Clock, DollarSign, Bell, Utensils } from 'lucide-react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

interface Menu {
  id: string;
  date: string;
  meals: {
    breakfast: { items: string[]; price: number };
    lunch: { items: string[]; price: number };
    dinner: { items: string[]; price: number };
  };
}

interface Order {
  id: string;
  meal_date: string;
  meal_type: string;
  items: any[];
  status: string;
}

interface Bill {
  id: string;
  total_amount: number;
  period_start: string;
  period_end: string;
  payment_status: string;
}

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [todayMenu, setTodayMenu] = useState<Menu | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [pendingBills, setPendingBills] = useState<Bill[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [menuRes, ordersRes, billsRes, notificationsRes] = await Promise.allSettled([
        api.getMenu(today),
        api.getMyOrders(),
        api.getMyBills(),
        api.getMyNotifications()
      ]);

      if (menuRes.status === 'fulfilled') {
        setTodayMenu(menuRes.value.menu);
      } else {
        // Only log non-404 menu errors
        if (!menuRes.reason?.message?.includes('Menu not found')) {
          console.error('Menu load error:', menuRes.reason);
        }
      }

      if (ordersRes.status === 'fulfilled') {
        setRecentOrders(ordersRes.value.orders.slice(0, 5));
      } else {
        console.error('Orders load error:', ordersRes.reason);
      }

      if (billsRes.status === 'fulfilled') {
        const unpaidBills = billsRes.value.bills.filter((bill: Bill) => bill.payment_status === 'pending');
        setPendingBills(unpaidBills);
      } else {
        console.error('Bills load error:', billsRes.reason);
      }

      if (notificationsRes.status === 'fulfilled') {
        setNotifications(notificationsRes.value.notifications.slice(0, 5));
      } else {
        console.error('Notifications load error:', notificationsRes.reason);
      }
    } catch (error) {
      console.error('Dashboard data load error:', error);
      toast.error('Failed to load some dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleOrderMeal = async (mealType: string) => {
    if (!todayMenu) return;

    const meal = todayMenu.meals[mealType as keyof typeof todayMenu.meals];
    if (!meal) return;

    try {
      await api.createOrder({
        meal_date: today,
        meal_type: mealType,
        items: meal.items.map(item => ({ name: item, price: meal.price / meal.items.length }))
      });

      toast.success(`${mealType.charAt(0).toUpperCase() + mealType.slice(1)} ordered successfully!`);
      loadDashboardData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground">Here's your mess overview for today</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Utensils className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Recent Orders</p>
                <p className="text-2xl font-bold">{recentOrders.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Pending Bills</p>
                <p className="text-2xl font-bold">{pendingBills.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Notifications</p>
                <p className="text-2xl font-bold">{notifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Today's Date</p>
                <p className="text-lg font-bold">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Menu */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Utensils className="h-5 w-5" />
            Today's Menu
          </CardTitle>
          <CardDescription>Order your meals for today</CardDescription>
        </CardHeader>
        <CardContent>
          {todayMenu ? (
            <div className="grid gap-4 md:grid-cols-3">
              {Object.entries(todayMenu.meals).map(([mealType, meal]) => (
                <Card key={mealType}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg capitalize">{mealType}</CardTitle>
                    <Badge variant="secondary">₹{meal.price}</Badge>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside text-sm mb-4 space-y-1">
                      {meal.items.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                    <Button 
                      onClick={() => handleOrderMeal(mealType)}
                      className="w-full"
                      size="sm"
                    >
                      Order {mealType}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No menu available for today</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Your latest meal orders</CardDescription>
          </CardHeader>
          <CardContent>
            {recentOrders.length > 0 ? (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium capitalize">{order.meal_type}</p>
                      <p className="text-sm text-muted-foreground">{order.meal_date}</p>
                    </div>
                    <Badge variant={order.status === 'confirmed' ? 'default' : 'secondary'}>
                      {order.status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No recent orders</p>
            )}
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Notifications</CardTitle>
            <CardDescription>Important updates and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            {notifications.length > 0 ? (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className="p-3 border rounded">
                    <p className="text-sm">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(notification.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No new notifications</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};