import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { errorMessage } from "@/lib/errors";
import { addToList, removeFromList } from "@/lib/userStore";
import { useUserData } from "./useUserData";

export function useSavedPosts() {
  const { uid, profile } = useUserData();
  const navigate = useNavigate();

  const toggle = async (id: number) => {
    if (!uid) {
      toast("Sign in to save articles", { action: { label: "Sign in", onClick: () => navigate("/login", { state: { from: `/blog/${id}` } }) } });
      return;
    }
    const saved = profile.savedPosts.includes(id);
    try {
      await (saved ? removeFromList : addToList)(uid, "savedPosts", id);
      toast.success(saved ? "Removed from saved articles" : "Article saved");
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  return { savedPosts: profile.savedPosts, signedIn: !!uid, toggle };
}
