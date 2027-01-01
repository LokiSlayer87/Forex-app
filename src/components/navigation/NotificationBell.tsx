import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Bell, Clock, TrendingUp } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { type Notification, useNotifications } from "@/hooks/useNotifications";

const ICONS: Record<Notification["kind"], { Icon: typeof Bell; className: string }> = {
  overdue: { Icon: AlertTriangle, className: "text-destructive bg-destructive/10" },
  due: { Icon: Clock, className: "text-orange-600 bg-orange-100" },
  rate: { Icon: TrendingUp, className: "text-green-600 bg-green-50" },
};

const NotificationBell = () => {
  const notifications = useNotifications();
  const [open, setOpen] = useState(false);
  const count = notifications.length;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className="relative h-10 w-10 inline-flex items-center justify-center rounded-md text-foreground hover:text-primary hover:bg-muted transition-colors"
        aria-label={count ? `Notifications, ${count} active` : "Notifications"}
      >
        <Bell className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-semibold leading-4 text-center">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <p className="px-4 py-3 font-semibold text-sm border-b border-border">Notifications</p>
        {count === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-muted-foreground">
            Nothing needs your attention. Due payments and rate alerts show up here.
          </p>
        ) : (
          <ul className="max-h-80 overflow-y-auto py-1">
            {notifications.map(({ id, kind, title, detail, to }) => {
              const { Icon, className } = ICONS[kind];
              return (
                <li key={id}>
                  <Link to={to} onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted transition-colors">
                    <span className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${className}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium truncate">{title}</span>
                      <span className="block text-xs text-muted-foreground">{detail}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default NotificationBell;
