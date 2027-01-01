import { useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/dates";
import { errorMessage } from "@/lib/errors";
import { formatMoney } from "@/lib/money";
import type { Payment } from "@/lib/payments";
import { deletePayments } from "@/lib/userStore";

interface Props {
  uid: string;
  payment: Payment;
  /** Every remaining payment of the same plan, including this one. */
  plan: Payment[];
  onClose: () => void;
}

const DeletePaymentDialog = ({ uid, payment, plan, onClose }: Props) => {
  const [busy, setBusy] = useState(false);

  const remove = async (payments: Payment[]) => {
    setBusy(true);
    try {
      await deletePayments(uid, payments);
      toast.success(payments.length > 1 ? `${payments.length} payments deleted` : "Payment deleted");
      onClose();
    } catch (error) {
      toast.error(errorMessage(error));
      setBusy(false);
    }
  };

  return (
    <AlertDialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <AlertDialogContent className="w-[calc(100%-2rem)] rounded-lg">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this payment?</AlertDialogTitle>
          <AlertDialogDescription>
            {payment.university}, {formatMoney(payment.amount, payment.currency)}, due {formatDate(payment.dueDate)}.
            {plan.length > 1 && ` It belongs to a plan with ${plan.length} payments.`} Any saved receipt is deleted too.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2 sm:gap-0">
          <AlertDialogCancel disabled={busy}>Cancel</AlertDialogCancel>
          {plan.length > 1 && (
            <Button variant="outline" className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => remove(plan)} disabled={busy}>
              Delete all {plan.length}
            </Button>
          )}
          <Button variant="destructive" onClick={() => remove([payment])} disabled={busy}>
            {plan.length > 1 ? "Delete this one" : "Delete"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeletePaymentDialog;
