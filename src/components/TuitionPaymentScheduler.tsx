import { useState } from "react";
import { CalendarCheck, CalendarPlus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import PageShell from "@/components/layout/PageShell";
import DeletePaymentDialog from "@/components/scheduler/DeletePaymentDialog";
import PaymentForm from "@/components/scheduler/PaymentForm";
import PaymentRow from "@/components/scheduler/PaymentRow";
import ReceiptDialog from "@/components/scheduler/ReceiptDialog";
import { ProgressCard, RemindersCard } from "@/components/scheduler/SchedulerSidebar";
import { useUserData } from "@/hooks/useUserData";
import { type Payment, unpaid } from "@/lib/payments";

type OpenDialog = { type: "add" } | { type: "edit" | "delete" | "receipt"; id: string } | null;

const TuitionPaymentScheduler = () => {
  const { uid, payments, profile, ready, error } = useUserData();
  const [tab, setTab] = useState<"upcoming" | "paid">("upcoming");
  const [dialog, setDialog] = useState<OpenDialog>(null);

  const upcoming = unpaid(payments);
  const paid = payments.filter((p) => p.paidDate).sort((a, b) => b.paidDate!.localeCompare(a.paidDate!) || b.dueDate.localeCompare(a.dueDate));
  const visible = tab === "upcoming" ? upcoming : paid;
  const selected = dialog && dialog.type !== "add" ? payments.find((p) => p.id === dialog.id) : undefined;
  const close = () => setDialog(null);
  const open = (type: "edit" | "delete" | "receipt", payment: Payment) => () => setDialog({ type, id: payment.id });

  const addButton = (
    <Button onClick={() => setDialog({ type: "add" })} disabled={!ready} size="lg" className="w-full sm:w-auto">
      <Plus className="mr-2 h-5 w-5" />Add New Payment
    </Button>
  );

  return (
    <PageShell
      title="Tuition Payment Scheduler"
      description="Stay on top of your tuition deadlines and never miss a payment."
      actions={payments.length > 0 && addButton}
    >
      {error ? (
        <Card className="border-destructive/30 bg-destructive/5"><CardContent className="p-6 text-sm text-destructive">{error}</CardContent></Card>
      ) : !ready ? (
        <div className="grid lg:grid-cols-[1fr_20rem] gap-6"><Skeleton className="h-72" /><Skeleton className="h-72" /></div>
      ) : payments.length === 0 ? (
        <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
          <CardContent className="py-14 px-6 flex flex-col items-center text-center gap-4">
            <span className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><CalendarPlus className="h-7 w-7" /></span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">No payments yet</h2>
              <p className="text-sm text-muted-foreground max-w-sm">Add a single payment, or split your tuition into instalments and get every due date at once.</p>
            </div>
            {addButton}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem] gap-6 items-start">
          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0 order-2 lg:order-1">
            <CardHeader className="flex-row items-center justify-between gap-3 space-y-0 flex-wrap p-4 sm:p-6">
              <CardTitle className="text-lg">Payments</CardTitle>
              <div className="flex gap-1 p-1 rounded-lg bg-muted" role="group" aria-label="Show payments">
                {([["upcoming", "Upcoming", upcoming.length], ["paid", "Paid", paid.length]] as const).map(([value, label, count]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={tab === value}
                    onClick={() => setTab(value)}
                    className={`h-8 px-3 rounded-md text-sm font-medium transition-colors ${tab === value ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {label} ({count})
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
              {visible.length === 0 ? (
                <div className="py-10 flex flex-col items-center gap-2 text-center text-sm text-muted-foreground">
                  <CalendarCheck className="h-8 w-8 text-green-600" />
                  {tab === "upcoming" ? "No upcoming payments. You're all caught up!" : "Payments you mark as paid are kept here."}
                </div>
              ) : (
                <ul className="space-y-3">
                  {visible.map((payment) => (
                    <PaymentRow
                      key={payment.id}
                      uid={uid!}
                      payment={payment}
                      onEdit={open("edit", payment)}
                      onDelete={open("delete", payment)}
                      onViewReceipt={open("receipt", payment)}
                    />
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <div className="contents lg:block lg:space-y-6 lg:order-2">
            <div className="order-1"><ProgressCard payments={payments} /></div>
            <div className="order-3"><RemindersCard uid={uid!} payments={payments} reminders={profile.reminders} /></div>
          </div>
        </div>
      )}

      {uid && dialog?.type === "add" && <PaymentForm uid={uid} onClose={close} />}
      {uid && selected && dialog?.type === "edit" && <PaymentForm uid={uid} payment={selected} onClose={close} />}
      {uid && selected && dialog?.type === "receipt" && <ReceiptDialog uid={uid} payment={selected} onClose={close} />}
      {uid && selected && dialog?.type === "delete" && (
        <DeletePaymentDialog uid={uid} payment={selected} plan={payments.filter((p) => p.planId === selected.planId)} onClose={close} />
      )}
    </PageShell>
  );
};

export default TuitionPaymentScheduler;
