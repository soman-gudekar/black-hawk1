import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Users, DollarSign, Package, TrendingUp, AlertTriangle, Calendar } from 'lucide-react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { SeedData } from '../features/SeedData';
import { toast } from 'sonner@2.0.3';

interface Analytics {
  total_orders: number;
  total_revenue: number;
  low_stock_items: any[];
  recent_orders: any[];
  order_trends: {
    today: number;
    this_week: number;
  };
}

export const ManagerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const { analytics: data } = await api.getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error('Analytics load error:', error);
      toast.error('Failed to load analytics data');
    } finally {
      setLoading(false);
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
        <h1 className="text-3xl font-bold">Manager Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user?.name}! Here's your mess overview</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Total Orders</p>
                <p className="text-2xl font-bold">{analytics?.total_orders || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Total Revenue</p>
                <p className="text-2xl font-bold">₹{analytics?.total_revenue || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Package className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Low Stock Items</p>
                <p className="text-2xl font-bold text-red-600">{analytics?.low_stock_items?.length || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <div className="ml-2">
                <p className="text-sm font-medium">Today's Orders</p>
                <p className="text-2xl font-bold">{analytics?.order_trends?.today || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts and Quick Actions */}
      {analytics?.low_stock_items && analytics.low_stock_items.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="h-5 w-5" />
              Low Stock Alert
            </CardTitle>
            <CardDescription className="text-red-600">
              {analytics.low_stock_items.length} items are running low
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {analytics.low_stock_items.slice(0, 3).map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>{item.item_name}</span>
                  <Badge variant="destructive">{item.quantity} {item.unit} left</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders from students</CardDescription>
          </CardHeader>
          <CardContent>
            {analytics?.recent_orders && analytics.recent_orders.length > 0 ? (
              <div className="space-y-3">
                {analytics.recent_orders.map((order, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium capitalize">{order.meal_type}</p>
                      <p className="text-sm text-muted-foreground">{order.meal_date}</p>
                    </div>
                    <Badge variant="default">{order.status}</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No recent orders</p>
            )}
          </CardContent>
        </Card>

        {/* Demo Data Setup */}
        <SeedData />
      </div>

      {/* Order Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Order Trends</CardTitle>
          <CardDescription>Weekly order statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 border rounded text-center">
              <p className="text-2xl font-bold">{analytics?.order_trends?.today || 0}</p>
              <p className="text-muted-foreground">Today's Orders</p>
            </div>
            <div className="p-4 border rounded text-center">
              <p className="text-2xl font-bold">{analytics?.order_trends?.this_week || 0}</p>
              <p className="text-muted-foreground">This Week's Orders</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};