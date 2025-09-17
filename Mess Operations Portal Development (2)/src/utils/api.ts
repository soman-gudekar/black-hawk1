import { projectId, publicAnonKey } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-b5a2f0f7`;

class ApiClient {
  private getAuthToken(): string | null {
    return localStorage.getItem('access_token');
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getAuthToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token || publicAnonKey}`,
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth methods
  async signup(userData: { email: string; password: string; name: string; role: string }) {
    return this.request<any>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getProfile() {
    return this.request<any>('/auth/profile');
  }

  async updateProfile(updates: any) {
    return this.request<any>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Menu methods
  async createMenu(menuData: { date: string; meals: any }) {
    return this.request<any>('/menus', {
      method: 'POST',
      body: JSON.stringify(menuData),
    });
  }

  async getMenu(date: string) {
    return this.request<any>(`/menus/${date}`);
  }

  async getMenus() {
    return this.request<any>('/menus');
  }

  // Order methods
  async createOrder(orderData: { meal_date: string; meal_type: string; items: any[] }) {
    return this.request<any>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getMyOrders() {
    return this.request<any>('/orders/my');
  }

  async getAllOrders() {
    return this.request<any>('/orders');
  }

  // Inventory methods
  async addInventoryItem(itemData: { item_name: string; quantity: number; unit: string; low_stock_threshold: number }) {
    return this.request<any>('/inventory', {
      method: 'POST',
      body: JSON.stringify(itemData),
    });
  }

  async getInventory() {
    return this.request<any>('/inventory');
  }

  async updateInventoryItem(id: string, updates: any) {
    return this.request<any>(`/inventory/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Billing methods
  async generateBill(billData: { user_id: string; period_start: string; period_end: string }) {
    return this.request<any>('/bills/generate', {
      method: 'POST',
      body: JSON.stringify(billData),
    });
  }

  async getMyBills() {
    return this.request<any>('/bills/my');
  }

  // Analytics methods
  async getAnalytics() {
    return this.request<any>('/analytics/dashboard');
  }

  // Notification methods
  async sendNotification(notificationData: { recipient_id: string; message: string; type: string }) {
    return this.request<any>('/notifications', {
      method: 'POST',
      body: JSON.stringify(notificationData),
    });
  }

  async getMyNotifications() {
    return this.request<any>('/notifications/my');
  }
}

export const api = new ApiClient();