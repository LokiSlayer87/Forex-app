
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Plus, Check, Clock, AlertTriangle, Upload } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Payment {
  id: string;
  university: string;
  amount: number;
  dueDate: Date;
  status: "pending" | "paid" | "overdue";
  currency: string;
}

const TuitionPaymentScheduler = () => {
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: "1",
      university: "Sorbonne University",
      amount: 3000,
      dueDate: new Date("2025-01-15"),
      status: "pending",
      currency: "EUR"
    },
    {
      id: "2",
      university: "Sorbonne University",
      amount: 3000,
      dueDate: new Date("2025-04-15"),
      status: "pending",
      currency: "EUR"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    university: "",
    totalAmount: "",
    paymentType: "",
    installmentAmount: "",
    firstPaymentDate: undefined as Date | undefined,
    frequency: "",
    currency: "EUR"
  });

  const [notifications, setNotifications] = useState({
    threeDays: true,
    oneDay: true,
    dayOf: true,
    forexAlert: false
  });

  const totalPaid = payments.filter(p => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);
  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const progressPercentage = totalAmount > 0 ? (totalPaid / totalAmount) * 100 : 0;

  const handleSavePayment = () => {
    if (!formData.university || !formData.installmentAmount || !formData.firstPaymentDate) return;

    const newPayment: Payment = {
      id: Date.now().toString(),
      university: formData.university,
      amount: parseFloat(formData.installmentAmount) || 0,
      dueDate: formData.firstPaymentDate,
      status: formData.firstPaymentDate < new Date() ? "overdue" : "pending",
      currency: formData.currency,
    };

    setPayments([...payments, newPayment]);
    setFormData({
      university: "",
      totalAmount: "",
      paymentType: "",
      installmentAmount: "",
      firstPaymentDate: undefined,
      frequency: "",
      currency: "EUR",
    });
    setShowAddForm(false);
  };

  const markAsPaid = (id: string) => {
    setPayments(payments.map(p => p.id === id ? { ...p, status: "paid" as const } : p));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid": return <Check className="h-4 w-4 text-green-600" />;
      case "overdue": return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4 text-orange-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800";
      case "overdue": return "bg-red-100 text-red-800";
      default: return "bg-orange-100 text-orange-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 pb-36">
      <div className="max-w-md md:max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 pt-6">
          <h1 className="text-2xl font-bold text-gray-900">Tuition Payment Scheduler</h1>
          <p className="text-gray-600 text-sm">Stay on top of your tuition deadlines and never miss a payment.</p>
        </div>

        {/* Progress Tracker */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-center">Payment Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                €{totalPaid.toLocaleString()} of €{totalAmount.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">{Math.round(progressPercentage)}% Complete</div>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <div className="text-center text-sm text-gray-600">
              Remaining: €{(totalAmount - totalPaid).toLocaleString()}
            </div>
          </CardContent>
        </Card>

        {/* Add Payment Form */}
        {showAddForm && (
          <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-lg">Add New Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="university">University Name</Label>
                <Input
                  id="university"
                  placeholder="e.g., Sorbonne University"
                  value={formData.university}
                  onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="totalAmount">Total Amount</Label>
                  <Input
                    id="totalAmount"
                    placeholder="12000"
                    value={formData.totalAmount}
                    onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={formData.currency} onValueChange={(value) => setFormData({ ...formData, currency: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                      <SelectItem value="JPY">JPY (¥)</SelectItem>
                      <SelectItem value="CNY">CNY (¥)</SelectItem>
                      <SelectItem value="INR">INR (₹)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentType">Payment Type</Label>
                <Select value={formData.paymentType} onValueChange={(value) => setFormData({ ...formData, paymentType: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="one-time">One-time</SelectItem>
                    <SelectItem value="semester">Semester</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="installmentAmount">Installment Amount</Label>
                <Input
                  id="installmentAmount"
                  placeholder="3000"
                  value={formData.installmentAmount}
                  onChange={(e) => setFormData({ ...formData, installmentAmount: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>First Payment Due Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.firstPaymentDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.firstPaymentDate ? format(formData.firstPaymentDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={formData.firstPaymentDate}
                      onSelect={(date) => setFormData({ ...formData, firstPaymentDate: date })}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency">Frequency</Label>
                <Select value={formData.frequency} onValueChange={(value) => setFormData({ ...formData, frequency: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="semester">Semester</SelectItem>
                    <SelectItem value="custom">Custom Interval</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Upload Proof of Payment (Optional)</Label>
                <Button variant="outline" className="w-full">
                  <Upload className="mr-2 h-4 w-4" />
                  Choose File
                </Button>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex-1">
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleSavePayment}>Save Payment</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upcoming Payments */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Payments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {payments.filter(p => p.status !== "paid").length === 0 ? (
              <p className="text-center text-sm text-muted-foreground py-4">No upcoming payments. You're all caught up!</p>
            ) : payments.filter(p => p.status !== "paid").map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(payment.status)}
                  <div>
                    <div className="font-medium text-sm">{payment.university}</div>
                    <div className="text-xs text-gray-600">
                      Due: {format(payment.dueDate, "MMM dd, yyyy")}
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="font-bold text-sm">
                    {payment.currency} {payment.amount.toLocaleString()}
                  </div>
                  <Badge className={cn("text-xs", getStatusColor(payment.status))}>
                    {payment.status}
                  </Badge>
                  {payment.status === "pending" && (
                    <Button
                      size="sm"
                      onClick={() => markAsPaid(payment.id)}
                      className="text-xs h-6 px-2"
                    >
                      Mark Paid
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Reminders & Alerts */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg">Reminders & Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="threeDays">3 days before</Label>
              <Switch
                id="threeDays"
                checked={notifications.threeDays}
                onCheckedChange={(checked) => setNotifications({ ...notifications, threeDays: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="oneDay">1 day before</Label>
              <Switch
                id="oneDay"
                checked={notifications.oneDay}
                onCheckedChange={(checked) => setNotifications({ ...notifications, oneDay: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="dayOf">Day of payment</Label>
              <Switch
                id="dayOf"
                checked={notifications.dayOf}
                onCheckedChange={(checked) => setNotifications({ ...notifications, dayOf: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="forexAlert">Forex rate alerts</Label>
              <Switch
                id="forexAlert"
                checked={notifications.forexAlert}
                onCheckedChange={(checked) => setNotifications({ ...notifications, forexAlert: checked })}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fixed Add Button - positioned above bottom nav */}
      <div className="fixed bottom-20 left-4 right-4 flex justify-center z-20">
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg"
          size="lg"
        >
          <Plus className="mr-2 h-5 w-5" />
          {showAddForm ? "Close Form" : "Add New Payment"}
        </Button>
      </div>
    </div>
  );
};

export default TuitionPaymentScheduler;
