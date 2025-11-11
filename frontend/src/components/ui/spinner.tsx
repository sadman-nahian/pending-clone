import { Loader2Icon } from "lucide-react";
import { Shell } from "lucide-react";
import { cn } from "@/lib/utils";

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Shell
      role="status"
      aria-label="Loading"
      size="500"
      className={cn("size-8 text-sky-700/40 animate-spin", className)}
      {...props}
    />
  );
}

export { Spinner };
