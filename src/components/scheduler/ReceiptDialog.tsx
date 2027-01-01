import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { errorMessage } from "@/lib/errors";
import { dataURLToObjectURL } from "@/lib/files";
import type { Payment } from "@/lib/payments";
import { deleteReceipt, loadReceipt } from "@/lib/userStore";

const ReceiptDialog = ({ uid, payment, onClose }: { uid: string; payment: Payment; onClose: () => void }) => {
  const [receipt, setReceipt] = useState<{ url: string; name: string; isPdf: boolean } | null>(null);
  const [error, setError] = useState("");
  const [removing, setRemoving] = useState(false);

  useEffect(() => {
    let url = "";
    let closed = false;
    (async () => {
      try {
        const found = await loadReceipt(uid, payment.id);
        if (!found) throw new Error("This receipt is no longer available.");
        url = await dataURLToObjectURL(found.file);
        if (closed) URL.revokeObjectURL(url);
        else setReceipt({ url, name: found.name, isPdf: found.file.startsWith("data:application/pdf") });
      } catch (e) {
        if (!closed) setError(errorMessage(e));
      }
    })();
    return () => {
      closed = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [uid, payment.id]);

  const handleRemove = async () => {
    setRemoving(true);
    try {
      await deleteReceipt(uid, payment.id);
      toast.success("Receipt removed");
      onClose();
    } catch (e) {
      toast.error(errorMessage(e));
      setRemoving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto w-[calc(100%-2rem)] max-w-lg rounded-lg">
        <DialogHeader>
          <DialogTitle>Receipt</DialogTitle>
          <DialogDescription className="truncate">{payment.university}{receipt ? ` · ${receipt.name}` : ""}</DialogDescription>
        </DialogHeader>
        {error ? (
          <p className="py-8 text-center text-sm text-destructive">{error}</p>
        ) : !receipt ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Loading…</p>
        ) : receipt.isPdf ? (
          <p className="py-8 text-center text-sm text-muted-foreground">This receipt is a PDF. Download it to view it.</p>
        ) : (
          <img src={receipt.url} alt={`Receipt for ${payment.university}`} className="w-full rounded-lg border border-border" />
        )}
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={handleRemove} disabled={removing || !receipt}>
            <Trash2 className="h-4 w-4 mr-2" />Remove
          </Button>
          {receipt && (
            <Button className="flex-1" asChild>
              <a href={receipt.url} download={receipt.name}><Download className="h-4 w-4 mr-2" />Download</a>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReceiptDialog;
