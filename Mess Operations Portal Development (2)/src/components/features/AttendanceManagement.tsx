import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Calendar } from '../ui/calendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { CheckCircle, XCircle, Calendar as CalendarIcon, Clock, TrendingUp, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export const AttendanceManagement: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
  
  // Mock attendance data
  const attendanceStats = {
    currentMonth: 'December 2024',
    totalDays: 31,
    presentDays: 23,
    absentDays: 8,
    attendancePercentage: 74.2,
    lastMarked: '2024-12-16 19:45',
    streakDays: 5
  };

  const monthlyAttendance = [
    { date: '2024-12-01', status: 'present', meals: ['breakfast', 'lunch', 'dinner'] },
    { date: '2024-12-02', status: 'present', meals: ['breakfast', 'lunch'] },
    { date: '2024-12-03', status: 'absent', meals: [] },
    { date: '2024-12-04', status: 'present', meals: ['lunch', 'dinner'] },
    { date: '2024-12-05', status: 'present', meals: ['breakfast', 'lunch', 'dinner'] },
    { date: '2024-12-06', status: 'present', meals: ['breakfast', 'dinner'] },
    { date: '2024-12-07', status: 'absent', meals: [] },
    { date: '2024-12-08', status: 'present', meals: ['breakfast', 'lunch', 'dinner'] },
    { date: '2024-12-09', status: 'present', meals: ['lunch', 'dinner'] },
    { date: '2024-12-10', status: 'present', meals: ['breakfast', 'lunch'] },
    { date: '2024-12-11', status: 'absent', meals: [] },
    { date: '2024-12-12', status: 'present', meals: ['breakfast', 'lunch', 'dinner'] },
    { date: '2024-12-13', status: 'present', meals: ['breakfast', 'dinner'] },
    { date: '2024-12-14', status: 'present', meals: ['lunch', 'dinner'] },
    { date: '2024-12-15', status: 'present', meals: ['breakfast', 'lunch', 'dinner'] },
    { date: '2024-12-16', status: 'present', meals: ['breakfast', 'lunch'] }
  ];

  const weeklyStats = [
    { week: 'Week 1 (1-7 Dec)', present: 5, absent: 2, percentage: 71.4 },
    { week: 'Week 2 (8-14 Dec)', present: 6, absent: 1, percentage: 85.7 },
    { week: 'Week 3 (15-21 Dec)', present: 4, absent: 2, percentage: 66.7, current: true }
  ];

  const handleMarkAttendance = () => {
    toast.success('Attendance marked successfully for today!');
  };

  const handleBulkMarkAttendance = () => {
    toast.success('Monthly attendance updated successfully!');
  };

  const getAttendanceForDate = (date: string) => {
    return monthlyAttendance.find(a => a.date === date);
  };

  const renderCalendarDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    const attendance = getAttendanceForDate(dateStr);
    
    if (!attendance) return null;
    
    return (
      <div className="flex items-center justify-center w-full h-full relative">
        {attendance.status === 'present' ? (
          <CheckCircle className="w-4 h-4 text-green-600" />
        ) : (
          <XCircle className="w-4 h-4 text-red-600" />
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Attendance Management</h1>
        <p className="text-muted-foreground">Track your mess attendance and meal consumption</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
          <TabsTrigger value="mark">Mark Attendance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">{attendanceStats.presentDays}</p>
                    <p className="text-sm text-gray-600">Present Days</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <XCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-red-600">{attendanceStats.absentDays}</p>
                    <p className="text-sm text-gray-600">Absent Days</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{attendanceStats.attendancePercentage}%</p>
                    <p className="text-sm text-gray-600">Attendance Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <User className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-purple-600">{attendanceStats.streakDays}</p>
                    <p className="text-sm text-gray-600">Current Streak</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyStats.map((week, index) => (
                    <div key={index} className={`p-4 rounded-lg border ${week.current ? 'bg-blue-50 border-blue-200' : 'bg-gray-50'}`}>
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium">{week.week}</h4>
                          {week.current && <Badge className="mt-1" variant="secondary">Current</Badge>}
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">{week.percentage}%</p>
                          <p className="text-sm text-gray-600">{week.present}/{week.present + week.absent} days</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {monthlyAttendance.slice(-7).reverse().map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {day.status === 'present' ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600" />
                        )}
                        <span className="text-sm font-medium">
                          {new Date(day.date).toLocaleDateString('en-US', { 
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        {day.meals.length > 0 ? (
                          day.meals.map((meal, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {meal.charAt(0).toUpperCase()}
                            </Badge>
                          ))
                        ) : (
                          <Badge variant="secondary" className="text-xs">No meals</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Calendar Tab */}
        <TabsContent value="calendar">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Calendar - {currentMonth}</CardTitle>
              <CardDescription>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Present</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-600" />
                    <span className="text-sm">Absent</span>
                  </div>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  className="rounded-md border"
                  components={{
                    Day: ({ date }) => (
                      <div className="relative w-full h-full">
                        <div className="text-center p-2">
                          {date.getDate()}
                        </div>
                        {renderCalendarDay(date)}
                      </div>
                    )
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="statistics">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{attendanceStats.presentDays}</p>
                      <p className="text-sm text-green-800">Present Days</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <p className="text-2xl font-bold text-red-600">{attendanceStats.absentDays}</p>
                      <p className="text-sm text-red-800">Absent Days</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{attendanceStats.attendancePercentage}%</p>
                      <p className="text-sm text-blue-800">Overall Rate</p>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                      style={{ width: `${attendanceStats.attendancePercentage}%` }}
                    ></div>
                  </div>

                  <p className="text-center text-sm text-gray-600">
                    Your attendance rate is {attendanceStats.attendancePercentage}% this month
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Meal Consumption Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <p className="text-xl font-bold text-orange-600">18</p>
                    <p className="text-sm text-orange-800">Breakfast</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-xl font-bold text-green-600">22</p>
                    <p className="text-sm text-green-800">Lunch</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className="text-xl font-bold text-purple-600">20</p>
                    <p className="text-sm text-purple-800">Dinner</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Mark Attendance Tab */}
        <TabsContent value="mark">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Mark Today's Attendance</CardTitle>
                <CardDescription>
                  Mark your presence for {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric' 
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Last marked: {attendanceStats.lastMarked}</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Mark your attendance to track your mess participation and meal consumption.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button className="flex-1" onClick={handleMarkAttendance}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark Present for Today
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <XCircle className="w-4 h-4 mr-2" />
                    Mark Absent (Holiday/Leave)
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bulk Attendance Actions</CardTitle>
                <CardDescription>For managers or bulk operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" onClick={handleBulkMarkAttendance} className="w-full">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Update Monthly Attendance
                </Button>
                <Button variant="outline" className="w-full">
                  <Clock className="w-4 h-4 mr-2" />
                  Generate Attendance Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};