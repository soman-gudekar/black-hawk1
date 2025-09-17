import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Database, Loader2, CheckCircle } from 'lucide-react';
import { api } from '../../utils/api';
import { toast } from 'sonner@2.0.3';

export const SeedData: React.FC = () => {
  const [seeding, setSeeding] = useState(false);
  const [seeded, setSeeded] = useState(false);

  const sampleMenus = [
    {
      date: new Date().toISOString().split('T')[0],
      meals: {
        breakfast: {
          items: ['Poha', 'Bread Butter', 'Tea/Coffee', 'Banana'],
          price: 40
        },
        lunch: {
          items: ['Rice', 'Dal', 'Aloo Sabzi', 'Roti', 'Pickle', 'Curd'],
          price: 80
        },
        dinner: {
          items: ['Rice', 'Rajma', 'Mix Veg', 'Roti', 'Salad'],
          price: 75
        }
      }
    },
    {
      date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      meals: {
        breakfast: {
          items: ['Upma', 'Bread Jam', 'Tea/Coffee', 'Apple'],
          price: 45
        },
        lunch: {
          items: ['Rice', 'Sambar', 'Bhindi Sabzi', 'Chapati', 'Papad', 'Buttermilk'],
          price: 85
        },
        dinner: {
          items: ['Rice', 'Chana Dal', 'Cauliflower Sabzi', 'Roti', 'Raita'],
          price: 70
        }
      }
    }
  ];

  const sampleInventory = [
    { item_name: 'Rice', quantity: 50, unit: 'kg', low_stock_threshold: 10 },
    { item_name: 'Dal (Tur)', quantity: 25, unit: 'kg', low_stock_threshold: 5 },
    { item_name: 'Onions', quantity: 15, unit: 'kg', low_stock_threshold: 3 },
    { item_name: 'Potatoes', quantity: 8, unit: 'kg', low_stock_threshold: 5 },
    { item_name: 'Cooking Oil', quantity: 12, unit: 'liters', low_stock_threshold: 3 },
    { item_name: 'Wheat Flour', quantity: 30, unit: 'kg', low_stock_threshold: 8 },
    { item_name: 'Salt', quantity: 2, unit: 'kg', low_stock_threshold: 1 },
    { item_name: 'Sugar', quantity: 5, unit: 'kg', low_stock_threshold: 2 }
  ];

  const handleSeedData = async () => {
    setSeeding(true);
    
    try {
      // Create sample menus
      for (const menu of sampleMenus) {
        try {
          await api.createMenu(menu);
        } catch (error) {
          console.log('Menu already exists for', menu.date);
        }
      }

      // Create sample inventory items
      for (const item of sampleInventory) {
        try {
          await api.addInventoryItem(item);
        } catch (error) {
          console.log('Inventory item creation failed:', item.item_name);
        }
      }

      setSeeded(true);
      toast.success('Sample data created successfully!');
    } catch (error: any) {
      toast.error('Failed to create sample data');
      console.error('Seed data error:', error);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          Demo Data Setup
        </CardTitle>
        <CardDescription>
          Create sample menus and inventory items to explore the system
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="font-medium">This will create:</h4>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>Sample menus for today and tomorrow</li>
            <li>Basic inventory items (Rice, Dal, Vegetables, etc.)</li>
            <li>Some items with low stock to demonstrate alerts</li>
          </ul>
        </div>

        {seeded ? (
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <CheckCircle className="h-5 w-5" />
            Sample data has been created successfully!
          </div>
        ) : (
          <Button 
            onClick={handleSeedData} 
            disabled={seeding}
            className="w-full"
          >
            {seeding ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Sample Data...
              </>
            ) : (
              <>
                <Database className="mr-2 h-4 w-4" />
                Create Sample Data
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};