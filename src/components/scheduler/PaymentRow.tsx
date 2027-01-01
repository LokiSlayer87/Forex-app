import { useRef, useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, Check, Clock, MoreVertical, Paperclip, Pencil, Trash2, Undo2, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate, todayISO } from "@/lib/dates";
import { errorMessage } from "@/lib/errors";
import { prepareReceipt } from "@/lib/files";
import { formatMoney } from "@/lib/money";
import { describeDue, getStatus, type Payment, type PaymentStatus } from "@/lib/payments";
import { saveReceipt, updatePayment } from "@/lib/userStore";

const STYLES: Record<PaymentStatus, { badge: string; icon: string; Icon: typeof Check }> = {
  paid: { badge: "bg-green-100 text-green-800 hover:bg-green-100", icon: "bg-green-100 text-green-600", Icon: Check },
  overdue: { badge: "bg-destructive/10 text-destructive hover:bg-destructive/10", icon: "bg-destructive/10 text-destructive", Icon: AlertTriangle },
  today: { badge: "bg-orange-100 text-orange-800 hover:bg-orange-100", icon: "bg-orange-100 text-orange-600", Icon: Clock },
  soon: { badge: "bg-orange-100 text-orange-800 hover:bg-orange-100", icon: "bg-orange-100 text-orange-600", Icon: Clock },
  upcoming: { badge: "bg-primary/10 text-primary hover:bg-primary/10", icon: "bg-primary/10 text-primary", Icon: Clock },
};

interface PaymentRowProps {
  uid: string;
  payment: Payment;
  onEdit: () => void;
  onDelete: () => void;
  onViewReceipt: () => void;
}

const PaymentRow = ({ uid, payment, onEdit, onDelete, onViewReceipt }: PaymentRowProps) => {
  const fileInput = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const today = todayISO();
  const status = getStatus(payment, today);
  const { badge, icon, Icon } = STYLES[status];

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const setPaid = (paidDate: string | null) => updatePayment(uid, payment.id, { paidDate });

  const handleMarkPaid = () => run(async () => {
    await setPaid(today);
    toast.success(`${formatMoney(payment.amount, payment.currency)} marked as paid`, {
      action: { label: "Undo", onClick: () => run(() => setPaid(null)) },
    });
  });

  const handleFile = (file: File | undefined) => file && run(async () => {
    await saveReceipt(uid, payment.id, { file: await prepareReceipt(file), name: file.name.slice(-200) });
    toast.success("Receipt saved");
  });

  return (
    <li className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-muted/60">
      <span className={`hidden sm:flex h-10 w-10 rounded-xl items-center justify-center shrink-0 ${icon}`}>
        <Icon className="h-5 w-5" />
      </span>

      <div className="flex-1 min-w-0 space-y-1">
        <p className="font-medium text-sm sm:text-base truncate">{payment.university}</p>
        <p className="text-xs sm:text-sm text-muted-foreground">
          {payment.paidDate ? `Paid ${formatDate(payment.paidDate)}` : `Due ${formatDate(payment.dueDate)}`}
          {payment.installments > 1 && ` · ${payment.installment} of ${payment.installments}`}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge className={`border-0 font-medium ${badge}`}>{status === "paid" ? "Paid" : describeDue(payment.dueDate, today)}</Badge>
          {payment.hasReceipt && (
            <button type="button" onClick={onViewReceipt} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline py-0.5">
              <Paperclip className="h-3 w-3" />Receipt
            </button>
          )}
        </div>
        {payment.notes && <p className="text-xs text-muted-foreground break-words whitespace-pre-line">{payment.notes}</p>}
      </div>

      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:gap-4 shrink-0">
        <p className="font-bold text-sm sm:text-base tabular-nums whitespace-nowrap">{formatMoney(payment.amount, payment.currency)}</p>
        <div className="flex items-center">
          {!payment.paidDate && (
            <Button size="sm" onClick={handleMarkPaid} disabled={busy}>Mark Paid</Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9" disabled={busy} aria-label={`More options for ${payment.university}, ${formatDate(payment.dueDate)}`}>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={onEdit}><Pencil className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => fileInput.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />{payment.hasReceipt ? "Replace receipt" : "Add receipt"}
              </DropdownMenuItem>
              {payment.paidDate && (
                <DropdownMenuItem onSelect={() => run(() => setPaid(null))}><Undo2 className="h-4 w-4 mr-2" />Mark as unpaid</DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={onDelete} className="text-destructive focus:text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <input
        ref={fileInput}
        type="file"
        accept="image/*,application/pdf"
        className="hidden"
        aria-label="Choose a receipt"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </li>
  );
};

export default PaymentRow;
