import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Calendar, Plus, Trash2, Edit } from 'lucide-react';
import { api } from '../../utils/api';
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

export const MenuManagement: React.FC = () => {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    breakfast: { items: '', price: 0 },
    lunch: { items: '', price: 0 },
    dinner: { items: '', price: 0 },
  });

  useEffect(() => {
    loadMenus();
  }, []);

  const loadMenus = async () => {
    try {
      const { menus: data } = await api.getMenus();
      setMenus(data);
    } catch (error) {
      console.error('Menus load error:', error);
      toast.error('Failed to load menus');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMenu = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const menuData = {
        date: formData.date,
        meals: {
          breakfast: {
            items: formData.breakfast.items.split(',').map(item => item.trim()).filter(Boolean),
            price: formData.breakfast.price
          },
          lunch: {
            items: formData.lunch.items.split(',').map(item => item.trim()).filter(Boolean),
            price: formData.lunch.price
          },
          dinner: {
            items: formData.dinner.items.split(',').map(item => item.trim()).filter(Boolean),
            price: formData.dinner.price
          }
        }
      };

      await api.createMenu(menuData);
      toast.success('Menu created successfully!');
      setShowCreateForm(false);
      setFormData({
        date: new Date().toISOString().split('T')[0],
        breakfast: { items: '', price: 0 },
        lunch: { items: '', price: 0 },
        dinner: { items: '', price: 0 },
      });
      loadMenus();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create menu');
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMealChange = (meal: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [meal]: {
        ...prev[meal as keyof typeof prev],
        [field]: value
      }
    }));
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Menu Management</h1>
          <p className="text-muted-foreground">Create and manage daily menus</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Menu
        </Button>
      </div>

      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Menu</CardTitle>
            <CardDescription>Add a new daily menu with meals and prices</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateMenu} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {['breakfast', 'lunch', 'dinner'].map((meal) => (
                  <Card key={meal}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg capitalize">{meal}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label htmlFor={`${meal}-items`}>Items (comma-separated)</Label>
                        <Textarea
                          id={`${meal}-items`}
                          placeholder="e.g., Rice, Dal, Sabzi, Roti"
                          value={formData[meal as keyof typeof formData].items}
                          onChange={(e) => handleMealChange(meal, 'items', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`${meal}-price`}>Price (₹)</Label>
                        <Input
                          id={`${meal}-price`}
                          type="number"
                          min="0"
                          step="0.01"
                          value={formData[meal as keyof typeof formData].price}
                          onChange={(e) => handleMealChange(meal, 'price', parseFloat(e.target.value) || 0)}
                          required
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex gap-2">
                <Button type="submit">Create Menu</Button>
                <Button type="button" variant="outline" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {menus.length > 0 ? (
          menus.map((menu) => (
            <Card key={menu.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      {new Date(menu.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </CardTitle>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {Object.entries(menu.meals).map(([mealType, meal]) => (
                    <div key={mealType} className="p-4 border rounded">
                      <h4 className="font-medium capitalize mb-2">{mealType}</h4>
                      <p className="text-lg font-bold text-blue-600 mb-2">₹{meal.price}</p>
                      <ul className="list-disc list-inside text-sm space-y-1">
                        {meal.items.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-muted-foreground">No menus created yet</p>
              <Button 
                className="mt-4" 
                onClick={() => setShowCreateForm(true)}
              >
                Create Your First Menu
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};