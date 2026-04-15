"use client";

import { useInView, useReducedMotion } from "motion/react";
import { type PropsWithChildren, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealProps = PropsWithChildren<{
	className?: string;
	delay?: number;
}>;

export function Reveal({ children, className, delay = 0 }: RevealProps) {
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref, {
		once: true,
		margin: "0px 0px -12% 0px",
	});
	const reduceMotion = useReducedMotion();

	return (
		<div
			ref={ref}
			className={cn(
				"reveal-frame",
				(reduceMotion || inView) && "is-visible",
				className,
			)}
			style={{ transitionDelay: `${delay}s` }}
		>
			{children}
		</div>
	);
}
