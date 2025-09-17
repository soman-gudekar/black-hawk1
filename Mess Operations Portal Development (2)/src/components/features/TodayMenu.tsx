import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Utensils, Clock, DollarSign, CheckCircle, Coffee } from 'lucide-react';
import { api } from '../../utils/api';
import { toast } from 'sonner@2.0.3';

interface MenuItem {
  name: string;
  price: number;
  description?: string;
}

interface MealSection {
  items: MenuItem[];
  timing: string;
}

interface Menu {
  id: string;
  date: string;
  meals: {
    breakfast: MealSection;
    lunch: MealSection;
    snacks: MealSection;
    dinner: MealSection;
  };
}

export const TodayMenu: React.FC = () => {
  const [menu, setMenu] = useState<Menu | null>(null);
  const [orderedMeals, setOrderedMeals] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [orderingItem, setOrderingItem] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];

  // King Caterers Menu with Pricing
  const kingCaterersMenu: Menu = {
    id: 'king_caterers_menu',
    date: today,
    meals: {
      breakfast: {
        timing: '7:30 AM – 9:30 AM',
        items: [
          { name: 'Poha / Upma', price: 20 },
          { name: 'Idli (2 pcs) with Sambar & Chutney', price: 25 },
          { name: 'Dosa (Plain)', price: 30 },
          { name: 'Masala Dosa', price: 40 },
          { name: 'Paratha with Curd/Pickle', price: 30 },
          { name: 'Tea', price: 10 },
          { name: 'Coffee', price: 15 },
          { name: 'Milk', price: 15 }
        ]
      },
      lunch: {
        timing: '12:30 PM – 2:30 PM',
        items: [
          { 
            name: 'Veg Thali', 
            price: 70,
            description: 'Includes 2 Sabji, Dal, Rice, 4 Chapati, Salad, Papad, Pickle'
          },
          { 
            name: 'Special Veg Thali', 
            price: 100,
            description: 'Includes Paneer Sabji, Dal, Rice, 4 Chapati, Salad, Sweet, Papad'
          },
          { 
            name: 'Non-Veg Thali', 
            price: 120,
            description: 'Chicken Curry/Fish Curry, Rice, 4 Chapati, Salad, Papad, Pickle'
          }
        ]
      },
      snacks: {
        timing: '5:00 PM – 6:30 PM',
        items: [
          { name: 'Samosa (2 pcs)', price: 20 },
          { name: 'Pakora (Plate)', price: 25 },
          { name: 'Maggi', price: 30 },
          { name: 'Sandwich', price: 35 },
          { name: 'Tea', price: 10 },
          { name: 'Coffee', price: 15 }
        ]
      },
      dinner: {
        timing: '8:00 PM – 10:00 PM',
        items: [
          { 
            name: 'Veg Thali', 
            price: 70,
            description: 'Includes 2 Sabji, Dal, Rice, 4 Chapati, Salad, Papad'
          },
          { 
            name: 'Special Dinner', 
            price: 100,
            description: 'Paneer Dish, Dal, Rice, 4 Chapati, Sweet, Salad, Papad'
          },
          { 
            name: 'Non-Veg Dinner', 
            price: 130,
            description: 'Chicken/Fish Curry, Rice, 4 Chapati, Salad, Papad'
          }
        ]
      }
    }
  };

  useEffect(() => {
    loadTodayMenu();
    loadMyOrders();
  }, []);

  const loadTodayMenu = async () => {
    try {
      const { menu: data } = await api.getMenu(today);
      setMenu(data);
    } catch (error: any) {
      // Use King Caterers menu as fallback
      setMenu(kingCaterersMenu);
    } finally {
      setLoading(false);
    }
  };

  const loadMyOrders = async () => {
    try {
      const { orders } = await api.getMyOrders();
      const todayOrders = orders.filter((order: any) => order.meal_date === today);
      setOrderedMeals(todayOrders.map((order: any) => `${order.meal_type}_${order.item_name}`));
    } catch (error) {
      console.error('Orders load error:', error);
    }
  };

  const handleOrderItem = async (mealType: string, item: MenuItem) => {
    if (!menu) return;

    const orderKey = `${mealType}_${item.name}`;
    setOrderingItem(orderKey);
    
    try {
      await api.createOrder({
        meal_date: today,
        meal_type: mealType,
        items: [{ name: item.name, price: item.price }]
      });

      toast.success(`${item.name} ordered successfully!`);
      setOrderedMeals(prev => [...prev, orderKey]);
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    } finally {
      setOrderingItem(null);
    }
  };

  const isItemOrdered = (mealType: string, itemName: string) => {
    return orderedMeals.includes(`${mealType}_${itemName}`);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid gap-4 md:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">King Caterers Menu</h1>
        <p className="text-muted-foreground">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
        <Badge className="mt-2 bg-green-100 text-green-800">Fresh meals prepared daily</Badge>
      </div>

      {menu && (
        <Tabs defaultValue="breakfast" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
            <TabsTrigger value="lunch">Lunch</TabsTrigger>
            <TabsTrigger value="snacks">Snacks</TabsTrigger>
            <TabsTrigger value="dinner">Dinner</TabsTrigger>
          </TabsList>

          {Object.entries(menu.meals).map(([mealType, meal]) => (
            <TabsContent key={mealType} value={mealType}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl capitalize flex items-center gap-2">
                    {mealType === 'breakfast' && <Coffee className="h-6 w-6" />}
                    {mealType === 'lunch' && <Utensils className="h-6 w-6" />}
                    {mealType === 'snacks' && <Coffee className="h-6 w-6" />}
                    {mealType === 'dinner' && <Utensils className="h-6 w-6" />}
                    {mealType} Menu
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {meal.timing}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {meal.items.map((item, index) => {
                      const isOrdered = isItemOrdered(mealType, item.name);
                      const isOrdering = orderingItem === `${mealType}_${item.name}`;
                      
                      return (
                        <Card key={index} className={`${isOrdered ? 'ring-2 ring-green-200 bg-green-50' : 'hover:shadow-md transition-shadow'}`}>
                          <CardContent className="p-4 space-y-3">
                            <div className="flex justify-between items-start">
                              <h4 className="font-medium text-sm leading-tight">{item.name}</h4>
                              <div className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3 text-green-600" />
                                <Badge variant="secondary" className="text-sm">
                                  ₹{item.price}
                                </Badge>
                              </div>
                            </div>
                            
                            {item.description && (
                              <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
                            )}

                            <div className="pt-2">
                              {isOrdered ? (
                                <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                                  <CheckCircle className="h-4 w-4" />
                                  Ordered
                                </div>
                              ) : (
                                <Button 
                                  size="sm"
                                  onClick={() => handleOrderItem(mealType, item)}
                                  className="w-full text-xs"
                                  disabled={isOrdering}
                                >
                                  {isOrdering ? (
                                    <>
                                      <Clock className="mr-1 h-3 w-3 animate-spin" />
                                      Ordering...
                                    </>
                                  ) : (
                                    `Order ₹${item.price}`
                                  )}
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
};