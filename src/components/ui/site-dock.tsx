"use client";

import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
	BriefcaseBusiness,
	Github,
	Home,
	Linkedin,
	Mail,
	UserRound,
} from "lucide-react";
import { AppleDock, AppleDockIcon } from "@/components/ui/apple-dock";
import { cn } from "@/lib/utils";

const dockItems = [
	{
		label: "Home",
		kind: "route",
		href: "/",
		icon: Home,
		bgColor: "bg-sky-500/14 dark:bg-sky-400/16",
		textColor: "text-sky-500 dark:text-sky-300",
	},
	{
		label: "Work",
		kind: "route",
		href: "/work",
		icon: BriefcaseBusiness,
		bgColor: "bg-violet-500/14 dark:bg-violet-400/16",
		textColor: "text-violet-500 dark:text-violet-300",
	},
	{
		label: "About",
		kind: "route",
		href: "/about",
		icon: UserRound,
		bgColor: "bg-emerald-500/14 dark:bg-emerald-400/16",
		textColor: "text-emerald-500 dark:text-emerald-300",
	},
	{
		label: "Contact",
		kind: "route",
		href: "/contact",
		icon: Mail,
		bgColor: "bg-amber-500/16 dark:bg-amber-400/16",
		textColor: "text-amber-500 dark:text-amber-300",
	},
	{
		label: "GitHub",
		kind: "external",
		href: "https://github.com/yourhandle",
		icon: Github,
		bgColor: "bg-neutral-500/12 dark:bg-neutral-400/12",
		textColor: "text-neutral-700 dark:text-neutral-200",
	},
	{
		label: "LinkedIn",
		kind: "external",
		href: "https://linkedin.com/in/yourhandle",
		icon: Linkedin,
		bgColor: "bg-blue-500/14 dark:bg-blue-400/16",
		textColor: "text-blue-500 dark:text-blue-300",
	},
] as const;

export function SiteDock() {
	const navigate = useNavigate();
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});

	return (
		<div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 hidden justify-center px-4 lg:flex">
			<div className="pointer-events-auto">
				<AppleDock
					iconMagnification={74}
					iconDistance={150}
					className="px-3 py-2 shadow-[var(--shadow-large)]"
				>
					{dockItems.map((item) => {
						const Icon = item.icon;
						const isActive = item.kind === "route" && pathname === item.href;
						const iconClasses = cn(
							"dock-icon-button relative flex h-full w-full items-center justify-center rounded-full no-underline bg-transparent",
							item.textColor,
							isActive &&
								"ring-1 ring-black/8 shadow-[0_8px_20px_rgba(0,0,0,0.08)] dark:ring-white/10 dark:shadow-[0_8px_20px_rgba(0,0,0,0.2)]",
						);

						return (
							<AppleDockIcon
								key={item.label}
								aria-label={item.label}
								role="link"
								tabIndex={0}
								className={cn(item.bgColor, item.textColor, "p-0")}
								onClick={() => {
									if (item.kind === "route") {
										navigate({ to: item.href });
										return;
									}

									window.open(item.href, "_blank", "noopener,noreferrer");
								}}
								onKeyDown={(event) => {
									if (event.key !== "Enter" && event.key !== " ") {
										return;
									}

									event.preventDefault();

									if (item.kind === "route") {
										navigate({ to: item.href });
										return;
									}

									window.open(item.href, "_blank", "noopener,noreferrer");
								}}
							>
								<div className={iconClasses}>
									<Icon className="size-[1.15rem]" />
								</div>
							</AppleDockIcon>
						);
					})}
				</AppleDock>
			</div>
		</div>
	);
}
