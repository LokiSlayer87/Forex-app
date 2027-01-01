import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/dates";
import { errorMessage } from "@/lib/errors";
import { CURRENCIES, CURRENCY_CODES, type Currency, formatMoney } from "@/lib/money";
import { buildSchedule, type Frequency, FREQUENCIES, MAX_INSTALLMENTS, type Payment } from "@/lib/payments";
import { addPayments, updatePayment } from "@/lib/userStore";

interface PaymentFormProps {
  uid: string;
  /** Leave out to add a new payment or plan. */
  payment?: Payment;
  onClose: () => void;
}

type Errors = Partial<Record<"university" | "amount" | "date" | "count" | "days", string>>;

const PaymentForm = ({ uid, payment, onClose }: PaymentFormProps) => {
  const [university, setUniversity] = useState(payment?.university ?? "");
  const [amount, setAmount] = useState(payment ? String(payment.amount) : "");
  const [currency, setCurrency] = useState<Currency>(payment?.currency ?? "EUR");
  const [date, setDate] = useState(payment?.dueDate ?? "");
  const [notes, setNotes] = useState(payment?.notes ?? "");
  const [isPlan, setIsPlan] = useState(false);
  const [count, setCount] = useState("4");
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [customDays, setCustomDays] = useState("30");
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const factor = 10 ** CURRENCIES[currency].decimals;
  const total = Math.round(Number(amount) * factor) / factor;
  const installments = isPlan ? Number(count) : 1;

  const findErrors = (): Errors => {
    const found: Errors = {};
    if (!university.trim()) found.university = "Enter the university or payee.";
    if (!(total > 0) || total > 1e9) found.amount = "Enter an amount above 0.";
    if (!/^[12]\d{3}-\d{2}-\d{2}$/.test(date)) found.date = "Choose a due date.";
    if (isPlan && (!Number.isInteger(installments) || installments < 2 || installments > MAX_INSTALLMENTS)) {
      found.count = `Enter a number from 2 to ${MAX_INSTALLMENTS}.`;
    } else if (isPlan && !found.amount && Math.round(total * factor) < installments) {
      found.amount = "This amount is too small to split.";
    }
    const days = Number(customDays);
    if (isPlan && frequency === "custom" && (!Number.isInteger(days) || days < 1 || days > 730)) {
      found.days = "Enter a number of days from 1 to 730.";
    }
    return found;
  };

  const currentErrors = findErrors();
  const planReady = !currentErrors.amount && !currentErrors.date && !currentErrors.count && !currentErrors.days;
  const schedule = planReady
    ? buildSchedule({ total, currency, count: installments, frequency, customDays: Number(customDays), firstDate: date })
    : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors(currentErrors);
    if (Object.keys(currentErrors).length) return;

    const shared = { university: university.trim(), currency, notes: notes.trim() };
    setSaving(true);
    try {
      if (payment) {
        await updatePayment(uid, payment.id, { ...shared, amount: total, dueDate: date });
        toast.success("Payment updated");
      } else {
        const planId = crypto.randomUUID();
        await addPayments(uid, schedule.map((item, i) => ({
          ...shared, ...item, planId, paidDate: null, installment: i + 1, installments, hasReceipt: false,
        })));
        toast.success(installments > 1 ? `${installments} payments scheduled` : "Payment added");
      }
      onClose();
    } catch (error) {
      toast.error(errorMessage(error));
      setSaving(false);
    }
  };

  const fieldError = (key: keyof Errors) =>
    errors[key] && currentErrors[key] ? (
      <p id={`${key}-error`} className="text-sm text-destructive">{currentErrors[key]}</p>
    ) : null;
  const invalid = (key: keyof Errors) =>
    errors[key] && currentErrors[key] ? { "aria-invalid": true, "aria-describedby": `${key}-error` } : {};

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto w-[calc(100%-2rem)] max-w-lg rounded-lg">
        <DialogHeader>
          <DialogTitle>{payment ? "Edit Payment" : "Add New Payment"}</DialogTitle>
          <DialogDescription>
            {payment
              ? payment.installments > 1
                ? `Changes apply to payment ${payment.installment} of ${payment.installments} only.`
                : "Update the details of this payment."
              : "Add a single payment, or split a total into instalments."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {!payment && (
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-muted" role="group" aria-label="Payment type">
              {[{ label: "One-time", plan: false }, { label: "Instalments", plan: true }].map(({ label, plan }) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={isPlan === plan}
                  onClick={() => setIsPlan(plan)}
                  className={`h-9 rounded-md text-sm font-medium transition-colors ${
                    isPlan === plan ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="university">University Name</Label>
            <Input id="university" maxLength={120} placeholder="e.g., Sorbonne University" value={university} onChange={(e) => setUniversity(e.target.value)} {...invalid("university")} />
            {fieldError("university")}
          </div>

          <div className="grid grid-cols-[1fr_8.5rem] gap-3">
            <div className="space-y-2">
              <Label htmlFor="amount">{isPlan ? "Total Amount" : "Amount"}</Label>
              <Input id="amount" type="number" inputMode="decimal" min="0" step="any" placeholder={isPlan ? "12000" : "3000"} value={amount} onChange={(e) => setAmount(e.target.value)} {...invalid("amount")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={currency} onValueChange={(value) => setCurrency(value as Currency)}>
                <SelectTrigger id="currency"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CURRENCY_CODES.map((code) => (
                    <SelectItem key={code} value={code}>{code} ({CURRENCIES[code].symbol})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {errors.amount && currentErrors.amount && <div className="col-span-2 -mt-1">{fieldError("amount")}</div>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">{isPlan ? "First Payment Due Date" : "Due Date"}</Label>
            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} {...invalid("date")} />
            {fieldError("date")}
          </div>

          {isPlan && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="count">Number of Payments</Label>
                  <Input id="count" type="number" inputMode="numeric" min={2} max={MAX_INSTALLMENTS} value={count} onChange={(e) => setCount(e.target.value)} {...invalid("count")} />
                  {fieldError("count")}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select value={frequency} onValueChange={(value) => setFrequency(value as Frequency)}>
                    <SelectTrigger id="frequency"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(FREQUENCIES).map(([value, label]) => (
                        <SelectItem key={value} value={value}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {frequency === "custom" && (
                <div className="space-y-2">
                  <Label htmlFor="days">Days Between Payments</Label>
                  <Input id="days" type="number" inputMode="numeric" min={1} max={730} value={customDays} onChange={(e) => setCustomDays(e.target.value)} {...invalid("days")} />
                  {fieldError("days")}
                </div>
              )}
              <div className="rounded-lg bg-muted p-3">
                <p className="text-sm font-medium mb-2">Your schedule</p>
                {schedule.length > 0 ? (
                  <ol className="max-h-40 overflow-y-auto space-y-1 text-sm">
                    {schedule.map((item, i) => (
                      <li key={i} className="flex justify-between gap-3 pr-2">
                        <span className="text-muted-foreground">{i + 1}. {formatDate(item.dueDate)}</span>
                        <span className="font-medium tabular-nums">{formatMoney(item.amount, currency)}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm text-muted-foreground">Enter a total and first due date to see each payment.</p>
                )}
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea id="notes" rows={2} maxLength={500} placeholder="Payment reference, bank details…" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose} disabled={saving}>Cancel</Button>
            <Button type="submit" className="flex-1" disabled={saving}>
              {saving ? "Saving…" : payment ? "Save Changes" : isPlan ? "Save Schedule" : "Save Payment"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentForm;
