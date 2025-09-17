import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { AlertTriangle, Download, CreditCard, Receipt, Calendar, DollarSign, Utensils, Home } from 'lucide-react';
import { toast } from 'sonner';

export const BillsManagement: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState('card');

  const monthlyBills = [
    {
      id: 'BILL_DEC_2024',
      month: 'December 2024',
      monthlyFee: 4000,
      breakfastOrders: 18,
      breakfastAmount: 340,
      lunchOrders: 22,
      lunchAmount: 1540,
      snacksOrders: 12,
      snacksAmount: 280,
      dinnerOrders: 20,
      dinnerAmount: 1400,
      totalMealCharges: 3560,
      gst: 178,
      serviceCharge: 50,
      total: 7788,
      paidAmount: 0,
      dueDate: '2024-12-31',
      status: 'pending',
      generatedDate: '2024-12-01'
    },
    {
      id: 'BILL_NOV_2024',
      month: 'November 2024',
      monthlyFee: 4000,
      breakfastOrders: 20,
      breakfastAmount: 420,
      lunchOrders: 25,
      lunchAmount: 1750,
      snacksOrders: 15,
      snacksAmount: 350,
      dinnerOrders: 23,
      dinnerAmount: 1610,
      totalMealCharges: 4130,
      gst: 206,
      serviceCharge: 50,
      total: 8386,
      paidAmount: 8386,
      dueDate: '2024-11-30',
      status: 'paid',
      generatedDate: '2024-11-01',
      paymentDate: '2024-11-25'
    },
    {
      id: 'BILL_OCT_2024',
      month: 'October 2024',
      monthlyFee: 4000,
      breakfastOrders: 22,
      breakfastAmount: 460,
      lunchOrders: 28,
      lunchAmount: 1960,
      snacksOrders: 18,
      snacksAmount: 420,
      dinnerOrders: 25,
      dinnerAmount: 1750,
      totalMealCharges: 4590,
      gst: 229,
      serviceCharge: 50,
      total: 8869,
      paidAmount: 4000,
      dueDate: '2024-10-31',
      status: 'partially_paid',
      generatedDate: '2024-10-01'
    }
  ];

  const paymentHistory = [
    {
      id: 'PAY_001',
      date: '2024-11-25',
      amount: 8386,
      method: 'UPI',
      reference: 'UPI123456789',
      billId: 'BILL_NOV_2024',
      status: 'success'
    },
    {
      id: 'PAY_002',
      date: '2024-10-15',
      amount: 4000,
      method: 'Card',
      reference: 'CARD987654321',
      billId: 'BILL_OCT_2024',
      status: 'success'
    }
  ];

  const handlePayment = (billId: string, amount: number) => {
    toast.success(`Payment of ₹${amount} initiated successfully!`);
  };

  const handleDownloadBill = (billId: string) => {
    toast.info('Bill download started');
  };

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'paid': return 'default';
      case 'pending': return 'secondary';
      case 'partially_paid': return 'outline';
      case 'overdue': return 'destructive';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'partially_paid': return 'text-orange-600 bg-orange-50';
      case 'overdue': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const totalOutstanding = monthlyBills
    .filter(bill => bill.status !== 'paid')
    .reduce((sum, bill) => sum + (bill.total - bill.paidAmount), 0);

  return (
    <div className="space-y-6">
      {/* Outstanding Alert */}
      {totalOutstanding > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <h4 className="text-red-800 font-medium">Outstanding Dues</h4>
                <p className="text-red-700 text-sm">
                  Total outstanding amount: ₹{totalOutstanding}. Please clear your dues to avoid service suspension.
                </p>
              </div>
              <Button size="sm" className="ml-auto">
                Pay Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="current" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="current">Current Bills</TabsTrigger>
          <TabsTrigger value="history">Bill History</TabsTrigger>
          <TabsTrigger value="payments">Payment History</TabsTrigger>
        </TabsList>

        {/* Current Bills Tab */}
        <TabsContent value="current">
          <div className="space-y-6">
            {monthlyBills.filter(bill => bill.status !== 'paid').map((bill) => (
              <Card key={bill.id} className={getStatusColor(bill.status)}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Receipt className="w-5 h-5" />
                        {bill.month} - King Caterers
                      </CardTitle>
                      <CardDescription>
                        Generated on {bill.generatedDate} • Due: {bill.dueDate}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge variant={getBadgeVariant(bill.status)}>
                        {bill.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <p className="text-sm text-gray-600 mt-1">ID: {bill.id}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Bill Breakdown */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2">
                        <Home className="w-4 h-4" />
                        Monthly Charges
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Base Monthly Fee</span>
                          <span>₹{bill.monthlyFee}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Service Charge</span>
                          <span>₹{bill.serviceCharge}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2">
                        <Utensils className="w-4 h-4" />
                        Meal Charges
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Breakfast ({bill.breakfastOrders} orders)</span>
                          <span>₹{bill.breakfastAmount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Lunch ({bill.lunchOrders} orders)</span>
                          <span>₹{bill.lunchAmount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Snacks ({bill.snacksOrders} orders)</span>
                          <span>₹{bill.snacksAmount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Dinner ({bill.dinnerOrders} orders)</span>
                          <span>₹{bill.dinnerAmount}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bill Summary */}
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal (Monthly + Meals)</span>
                      <span>₹{bill.monthlyFee + bill.totalMealCharges}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>GST (5%)</span>
                      <span>₹{bill.gst}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Service Charge</span>
                      <span>₹{bill.serviceCharge}</span>
                    </div>
                    <div className="flex justify-between font-medium text-lg border-t pt-2">
                      <span>Total Amount</span>
                      <span>₹{bill.total}</span>
                    </div>
                    {bill.paidAmount > 0 && (
                      <>
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Paid Amount</span>
                          <span>-₹{bill.paidAmount}</span>
                        </div>
                        <div className="flex justify-between font-medium text-lg text-red-600">
                          <span>Outstanding</span>
                          <span>₹{bill.total - bill.paidAmount}</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button 
                      className="flex-1"
                      onClick={() => handlePayment(bill.id, bill.total - bill.paidAmount)}
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pay ₹{bill.total - bill.paidAmount}
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleDownloadBill(bill.id)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Bill History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Bill History</CardTitle>
              <CardDescription>All your previous bills from King Caterers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyBills.map((bill) => (
                  <div key={bill.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{bill.month}</h4>
                        <p className="text-sm text-gray-600">
                          Generated: {bill.generatedDate} • Due: {bill.dueDate}
                        </p>
                        {bill.paymentDate && (
                          <p className="text-sm text-green-600">Paid: {bill.paymentDate}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <Badge variant={getBadgeVariant(bill.status)}>
                          {bill.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <p className="text-sm font-medium mt-1">₹{bill.total}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Monthly Fee:</span>
                        <p className="font-medium">₹{bill.monthlyFee}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Meal Charges:</span>
                        <p className="font-medium">₹{bill.totalMealCharges}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Total Orders:</span>
                        <p className="font-medium">
                          {bill.breakfastOrders + bill.lunchOrders + bill.snacksOrders + bill.dinnerOrders}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <p className="font-medium">{bill.status.replace('_', ' ')}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm" onClick={() => handleDownloadBill(bill.id)}>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      {bill.status !== 'paid' && (
                        <Button size="sm" onClick={() => handlePayment(bill.id, bill.total - bill.paidAmount)}>
                          Pay Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment History Tab */}
        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Track all your payment transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{payment.id}</h4>
                          <Badge variant="default">Success</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{payment.date}</p>
                        <p className="text-sm text-gray-600">
                          Method: {payment.method} • Ref: {payment.reference}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-medium text-green-600">₹{payment.amount}</p>
                        <p className="text-sm text-gray-600">Bill: {payment.billId}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};