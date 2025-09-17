import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { AlertTriangle, Edit2, Save, X, Star, Clock, Receipt, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';

export const ProfileManagement: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: '+91 98765 43210',
    rollNumber: 'CS2024001',
    roomNumber: 'H-24, Room 205',
    profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    joinDate: '2024-01-15',
    messBalance: 1250,
    pendingDues: 850
  });

  const recentOrders = [
    {
      id: 'ORD001',
      date: '2024-12-16',
      items: ['Veg Thali', 'Tea'],
      amount: 80,
      status: 'completed',
      rating: 4.5,
      review: 'Good food quality, served hot!'
    },
    {
      id: 'ORD002', 
      date: '2024-12-15',
      items: ['Special Veg Thali', 'Coffee'],
      amount: 115,
      status: 'completed',
      rating: 5,
      review: 'Excellent paneer curry today!'
    },
    {
      id: 'ORD003',
      date: '2024-12-14', 
      items: ['Breakfast Combo', 'Milk'],
      amount: 55,
      status: 'completed',
      rating: 3.5,
      review: 'Poha was a bit bland'
    },
    {
      id: 'ORD004',
      date: '2024-12-13',
      items: ['Non-Veg Thali'],
      amount: 130,
      status: 'completed',
      rating: 4,
      review: 'Chicken curry was delicious!'
    }
  ];

  const pendingBills = [
    {
      id: 'BILL001',
      month: 'December 2024',
      monthlyFee: 4000,
      mealCharges: 850,
      total: 4850,
      dueDate: '2024-12-31',
      status: 'pending'
    },
    {
      id: 'BILL002', 
      month: 'November 2024',
      monthlyFee: 4000,
      mealCharges: 720,
      total: 4720,
      dueDate: '2024-11-30',
      status: 'overdue'
    }
  ];

  const attendanceData = {
    currentMonth: 'December 2024',
    totalDays: 31,
    presentDays: 23,
    absentDays: 8,
    attendancePercentage: 74.2,
    lastMarked: '2024-12-16 19:45'
  };

  const [newReview, setNewReview] = useState('');
  const [newRating, setNewRating] = useState(5);

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleSubmitReview = () => {
    toast.success('Review submitted successfully!');
    setNewReview('');
    setNewRating(5);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Pending Fees Alert */}
      {profileData.pendingDues > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <h4 className="text-red-800 font-medium">Pending Dues Alert</h4>
                <p className="text-red-700 text-sm">
                  You have pending dues of ₹{profileData.pendingDues}. Please clear your dues to avoid service suspension.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="orders">Recent Orders</TabsTrigger>
          <TabsTrigger value="bills">Bills</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Personal Information
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  >
                    {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                    {isEditing ? 'Save' : 'Edit'}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={profileData.profilePicture} />
                    <AvatarFallback>{profileData.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button variant="outline" size="sm">
                      Change Photo
                    </Button>
                  )}
                </div>

                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      value={profileData.email}
                      disabled={true}
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="roll">Roll Number</Label>
                    <Input
                      id="roll"
                      value={profileData.rollNumber}
                      disabled={true}
                    />
                  </div>

                  <div>
                    <Label htmlFor="room">Room Number</Label>
                    <Input
                      id="room"
                      value={profileData.roomNumber}
                      onChange={(e) => setProfileData({...profileData, roomNumber: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Account Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-green-800">Mess Balance</span>
                    <Badge className="bg-green-100 text-green-800">₹{profileData.messBalance}</Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="text-red-800">Pending Dues</span>
                    <Badge className="bg-red-100 text-red-800">₹{profileData.pendingDues}</Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-blue-800">Member Since</span>
                    <Badge className="bg-blue-100 text-blue-800">{profileData.joinDate}</Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span className="text-purple-800">Attendance</span>
                    <Badge className="bg-purple-100 text-purple-800">{attendanceData.attendancePercentage}%</Badge>
                  </div>
                </div>

                <Button className="w-full">
                  Recharge Mess Balance
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Recent Orders Tab */}
        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Your order history from King Caterers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{order.id}</span>
                          <Badge variant="secondary">{order.status}</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">₹{order.amount}</p>
                        <div className="flex items-center gap-1">
                          {renderStars(order.rating)}
                        </div>
                      </div>
                    </div>
                    <div className="mb-2">
                      <p className="text-sm font-medium">Items:</p>
                      <p className="text-sm text-gray-600">{order.items.join(', ')}</p>
                    </div>
                    {order.review && (
                      <div className="mt-2 p-2 bg-gray-50 rounded">
                        <p className="text-sm italic">"{order.review}"</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Bills Tab */}
        <TabsContent value="bills">
          <Card>
            <CardHeader>
              <CardTitle>Billing Information</CardTitle>
              <CardDescription>Monthly mess fees and meal charges</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingBills.map((bill) => (
                  <div key={bill.id} className={`border rounded-lg p-4 ${
                    bill.status === 'overdue' ? 'border-red-200 bg-red-50' : 'border-yellow-200 bg-yellow-50'
                  }`}>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{bill.month}</h4>
                        <p className="text-sm text-gray-600">Due: {bill.dueDate}</p>
                      </div>
                      <Badge variant={bill.status === 'overdue' ? 'destructive' : 'secondary'}>
                        {bill.status === 'overdue' ? 'Overdue' : 'Pending'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between text-sm">
                        <span>Monthly Mess Fee</span>
                        <span>₹{bill.monthlyFee}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Additional Meal Charges</span>
                        <span>₹{bill.mealCharges}</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between font-medium">
                        <span>Total Amount</span>
                        <span>₹{bill.total}</span>
                      </div>
                    </div>
                    
                    <Button size="sm" className="w-full">
                      Pay Now
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Attendance Tab */}
        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Record</CardTitle>
              <CardDescription>Track your mess attendance for {attendanceData.currentMonth}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{attendanceData.presentDays}</div>
                      <div className="text-sm text-green-800">Present Days</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">{attendanceData.absentDays}</div>
                      <div className="text-sm text-red-800">Absent Days</div>
                    </div>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">{attendanceData.attendancePercentage}%</div>
                    <div className="text-sm text-blue-800">Attendance Percentage</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button className="w-full" size="sm">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Today's Attendance
                      </Button>
                      <Button variant="outline" className="w-full" size="sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        View Full Calendar
                      </Button>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      Last marked: {attendanceData.lastMarked}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Write a Review</CardTitle>
                <CardDescription>Share your feedback about King Caterers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Rating</Label>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`w-6 h-6 cursor-pointer ${
                          i < newRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                        onClick={() => setNewRating(i + 1)}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="review">Your Review</Label>
                  <Textarea
                    id="review"
                    placeholder="Share your experience with the mess food and service..."
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button onClick={handleSubmitReview} disabled={!newReview.trim()}>
                  Submit Review
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Previous Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.filter(order => order.review).map((order) => (
                    <div key={order.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          {renderStars(order.rating)}
                          <span className="text-sm text-gray-600">{order.date}</span>
                        </div>
                        <Badge variant="outline">{order.id}</Badge>
                      </div>
                      <p className="text-sm italic">"{order.review}"</p>
                      <p className="text-xs text-gray-500 mt-1">Order: {order.items.join(', ')}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};