import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Utility functions
const generateId = () => crypto.randomUUID();
const getCurrentDate = () => new Date().toISOString().split('T')[0];
const getCurrentTime = () => new Date().toISOString();

// Auth middleware
const requireAuth = async (c: any, next: any) => {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return c.json({ error: 'Authorization header missing' }, 401);
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user?.id) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  c.set('userId', user.id);
  c.set('userEmail', user.email);
  await next();
};

// Health check endpoint
app.get("/make-server-b5a2f0f7/health", (c) => {
  return c.json({ status: "ok" });
});

// User registration
app.post("/make-server-b5a2f0f7/auth/signup", async (c) => {
  try {
    const { email, password, name, role } = await c.req.json();
    
    if (!email || !password || !name || !role) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    if (!['student', 'manager'].includes(role)) {
      return c.json({ error: 'Invalid role. Must be student or manager' }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      email_confirm: true // Auto-confirm since email server isn't configured
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Store user profile
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      role,
      created_at: getCurrentTime(),
      profile_complete: true
    });

    return c.json({ 
      message: 'User created successfully',
      user: { id: data.user.id, email, name, role }
    });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Get user profile
app.get("/make-server-b5a2f0f7/auth/profile", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (!user) {
      return c.json({ error: 'User profile not found' }, 404);
    }
    
    return c.json({ user });
  } catch (error) {
    console.log('Profile fetch error:', error);
    return c.json({ error: 'Failed to fetch profile' }, 500);
  }
});

// Update user profile
app.put("/make-server-b5a2f0f7/auth/profile", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const updates = await c.req.json();
    
    const existingUser = await kv.get(`user:${userId}`);
    if (!existingUser) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    const updatedUser = { ...existingUser, ...updates, updated_at: getCurrentTime() };
    await kv.set(`user:${userId}`, updatedUser);
    
    return c.json({ user: updatedUser });
  } catch (error) {
    console.log('Profile update error:', error);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

// Menu Management
app.post("/make-server-b5a2f0f7/menus", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (user?.role !== 'manager') {
      return c.json({ error: 'Only managers can create menus' }, 403);
    }
    
    const { date, meals } = await c.req.json();
    const menuId = generateId();
    
    const menu = {
      id: menuId,
      date,
      meals,
      created_by: userId,
      created_at: getCurrentTime(),
      updated_at: getCurrentTime()
    };
    
    await kv.set(`menu:${date}`, menu);
    
    return c.json({ menu });
  } catch (error) {
    console.log('Menu creation error:', error);
    return c.json({ error: 'Failed to create menu' }, 500);
  }
});

app.get("/make-server-b5a2f0f7/menus/:date", async (c) => {
  try {
    const date = c.req.param('date');
    const menu = await kv.get(`menu:${date}`);
    
    if (!menu) {
      return c.json({ error: 'Menu not found for this date' }, 404);
    }
    
    return c.json({ menu });
  } catch (error) {
    console.log('Menu fetch error:', error);
    return c.json({ error: 'Failed to fetch menu' }, 500);
  }
});

app.get("/make-server-b5a2f0f7/menus", async (c) => {
  try {
    const menus = await kv.getByPrefix('menu:');
    const sortedMenus = menus.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return c.json({ menus: sortedMenus });
  } catch (error) {
    console.log('Menus fetch error:', error);
    return c.json({ error: 'Failed to fetch menus' }, 500);
  }
});

// Order Management
app.post("/make-server-b5a2f0f7/orders", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const { meal_date, meal_type, items } = await c.req.json();
    const orderId = generateId();
    
    const order = {
      id: orderId,
      user_id: userId,
      meal_date,
      meal_type,
      items,
      status: 'confirmed',
      created_at: getCurrentTime()
    };
    
    await kv.set(`order:${orderId}`, order);
    await kv.set(`user_order:${userId}:${meal_date}:${meal_type}`, order);
    
    return c.json({ order });
  } catch (error) {
    console.log('Order creation error:', error);
    return c.json({ error: 'Failed to create order' }, 500);
  }
});

app.get("/make-server-b5a2f0f7/orders/my", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const orders = await kv.getByPrefix(`user_order:${userId}:`);
    
    return c.json({ orders });
  } catch (error) {
    console.log('Orders fetch error:', error);
    return c.json({ error: 'Failed to fetch orders' }, 500);
  }
});

app.get("/make-server-b5a2f0f7/orders", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (user?.role !== 'manager') {
      return c.json({ error: 'Only managers can view all orders' }, 403);
    }
    
    const orders = await kv.getByPrefix('order:');
    
    return c.json({ orders });
  } catch (error) {
    console.log('All orders fetch error:', error);
    return c.json({ error: 'Failed to fetch orders' }, 500);
  }
});

// Inventory Management
app.post("/make-server-b5a2f0f7/inventory", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (user?.role !== 'manager') {
      return c.json({ error: 'Only managers can manage inventory' }, 403);
    }
    
    const { item_name, quantity, unit, low_stock_threshold } = await c.req.json();
    const itemId = generateId();
    
    const inventoryItem = {
      id: itemId,
      item_name,
      quantity,
      unit,
      low_stock_threshold,
      created_at: getCurrentTime(),
      updated_at: getCurrentTime()
    };
    
    await kv.set(`inventory:${itemId}`, inventoryItem);
    
    return c.json({ item: inventoryItem });
  } catch (error) {
    console.log('Inventory creation error:', error);
    return c.json({ error: 'Failed to add inventory item' }, 500);
  }
});

app.get("/make-server-b5a2f0f7/inventory", requireAuth, async (c) => {
  try {
    const items = await kv.getByPrefix('inventory:');
    
    return c.json({ items });
  } catch (error) {
    console.log('Inventory fetch error:', error);
    return c.json({ error: 'Failed to fetch inventory' }, 500);
  }
});

app.put("/make-server-b5a2f0f7/inventory/:id", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (user?.role !== 'manager') {
      return c.json({ error: 'Only managers can update inventory' }, 403);
    }
    
    const itemId = c.req.param('id');
    const updates = await c.req.json();
    
    const existingItem = await kv.get(`inventory:${itemId}`);
    if (!existingItem) {
      return c.json({ error: 'Inventory item not found' }, 404);
    }
    
    const updatedItem = { ...existingItem, ...updates, updated_at: getCurrentTime() };
    await kv.set(`inventory:${itemId}`, updatedItem);
    
    return c.json({ item: updatedItem });
  } catch (error) {
    console.log('Inventory update error:', error);
    return c.json({ error: 'Failed to update inventory item' }, 500);
  }
});

// Billing Management
app.post("/make-server-b5a2f0f7/bills/generate", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (user?.role !== 'manager') {
      return c.json({ error: 'Only managers can generate bills' }, 403);
    }
    
    const { user_id, period_start, period_end } = await c.req.json();
    
    // Get user orders for the period
    const orders = await kv.getByPrefix(`user_order:${user_id}:`);
    const periodOrders = orders.filter(order => 
      order.meal_date >= period_start && order.meal_date <= period_end
    );
    
    // Calculate bill amount (simplified calculation)
    const totalAmount = periodOrders.reduce((sum, order) => {
      return sum + (order.items?.reduce((itemSum: number, item: any) => itemSum + (item.price || 50), 0) || 50);
    }, 0);
    
    const billId = generateId();
    const bill = {
      id: billId,
      user_id,
      period_start,
      period_end,
      total_amount: totalAmount,
      orders: periodOrders,
      payment_status: 'pending',
      generated_by: userId,
      created_at: getCurrentTime()
    };
    
    await kv.set(`bill:${billId}`, bill);
    await kv.set(`user_bill:${user_id}:${period_start}`, bill);
    
    return c.json({ bill });
  } catch (error) {
    console.log('Bill generation error:', error);
    return c.json({ error: 'Failed to generate bill' }, 500);
  }
});

app.get("/make-server-b5a2f0f7/bills/my", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const bills = await kv.getByPrefix(`user_bill:${userId}:`);
    
    return c.json({ bills });
  } catch (error) {
    console.log('User bills fetch error:', error);
    return c.json({ error: 'Failed to fetch bills' }, 500);
  }
});

// Analytics
app.get("/make-server-b5a2f0f7/analytics/dashboard", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (user?.role !== 'manager') {
      return c.json({ error: 'Only managers can view analytics' }, 403);
    }
    
    const [orders, inventory, bills] = await Promise.all([
      kv.getByPrefix('order:'),
      kv.getByPrefix('inventory:'),
      kv.getByPrefix('bill:')
    ]);
    
    const analytics = {
      total_orders: orders.length,
      total_revenue: bills.reduce((sum, bill) => sum + (bill.total_amount || 0), 0),
      low_stock_items: inventory.filter(item => item.quantity <= item.low_stock_threshold),
      recent_orders: orders.slice(-10).reverse(),
      order_trends: {
        today: orders.filter(order => order.meal_date === getCurrentDate()).length,
        this_week: orders.filter(order => {
          const orderDate = new Date(order.meal_date);
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          return orderDate >= weekAgo;
        }).length
      }
    };
    
    return c.json({ analytics });
  } catch (error) {
    console.log('Analytics fetch error:', error);
    return c.json({ error: 'Failed to fetch analytics' }, 500);
  }
});

// Notifications
app.post("/make-server-b5a2f0f7/notifications", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const user = await kv.get(`user:${userId}`);
    
    if (user?.role !== 'manager') {
      return c.json({ error: 'Only managers can send notifications' }, 403);
    }
    
    const { recipient_id, message, type } = await c.req.json();
    const notificationId = generateId();
    
    const notification = {
      id: notificationId,
      recipient_id,
      message,
      type,
      read: false,
      sent_by: userId,
      created_at: getCurrentTime()
    };
    
    await kv.set(`notification:${notificationId}`, notification);
    await kv.set(`user_notification:${recipient_id}:${notificationId}`, notification);
    
    return c.json({ notification });
  } catch (error) {
    console.log('Notification creation error:', error);
    return c.json({ error: 'Failed to send notification' }, 500);
  }
});

app.get("/make-server-b5a2f0f7/notifications/my", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const notifications = await kv.getByPrefix(`user_notification:${userId}:`);
    
    return c.json({ notifications: notifications.reverse() });
  } catch (error) {
    console.log('Notifications fetch error:', error);
    return c.json({ error: 'Failed to fetch notifications' }, 500);
  }
});

Deno.serve(app.fetch);