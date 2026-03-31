import { useStore } from "../context/StoreContext";


const Toast=()=>{
  const { toast } = useStore();
  if (!toast) return null;
  const icon = toast.type === "heart" ? "❤️" : toast.type === "rm" ? "🗑️" : "✓";
  return <div className="toast">{icon} {toast.msg}</div>;
}

export default Toast;