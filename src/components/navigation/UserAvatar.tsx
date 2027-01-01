import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { useUserData } from "@/hooks/useUserData";
import { cn } from "@/lib/utils";

const UserAvatar = ({ className }: { className?: string }) => {
  const { user } = useAuth();
  const { profile } = useUserData();
  const initials = (user?.name ?? "").split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

  return (
    <Avatar className={cn("h-8 w-8", className)}>
      {profile.photo && <AvatarImage src={profile.photo} alt="" className="object-cover" />}
      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-[0.8em]">{initials || "U"}</AvatarFallback>
    </Avatar>
  );
};

export default UserAvatar;
