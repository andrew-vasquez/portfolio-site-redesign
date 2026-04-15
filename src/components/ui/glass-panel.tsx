import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function GlassPanel({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return <div className={cn("surface-panel", className)} {...props} />;
}
