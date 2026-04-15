"use client";

import { cva, type VariantProps } from "class-variance-authority";
import {
	type MotionProps,
	type MotionValue,
	motion,
	useMotionValue,
	useSpring,
	useTransform,
} from "motion/react";
import React, { type PropsWithChildren, useRef } from "react";
import { cn } from "@/lib/utils";

export interface AppleDockProps extends VariantProps<typeof appleDockVariants> {
	className?: string;
	iconSize?: number;
	iconMagnification?: number;
	disableMagnification?: boolean;
	iconDistance?: number;
	direction?: "top" | "middle" | "bottom";
	children: React.ReactNode;
}

const DEFAULT_SIZE = 40;
const DEFAULT_MAGNIFICATION = 60;
const DEFAULT_DISTANCE = 140;
const DEFAULT_DISABLE_MAGNIFICATION = false;

const appleDockVariants = cva(
	"dock-shell supports-backdrop-blur:bg-white/10 supports-backdrop-blur:dark:bg-black/10 mx-auto mt-8 flex h-[58px] w-max items-center justify-center gap-2 rounded-2xl border p-2 backdrop-blur-md",
);

export const AppleDock = React.forwardRef<HTMLDivElement, AppleDockProps>(
	(
		{
			className,
			children,
			iconSize = DEFAULT_SIZE,
			iconMagnification = DEFAULT_MAGNIFICATION,
			disableMagnification = DEFAULT_DISABLE_MAGNIFICATION,
			iconDistance = DEFAULT_DISTANCE,
			direction = "middle",
			...props
		},
		ref,
	) => {
		const mouseX = useMotionValue(Infinity);

		const renderedChildren = React.Children.map(children, (child) => {
			if (
				React.isValidElement<AppleDockIconProps>(child) &&
				child.type === AppleDockIcon
			) {
				return React.cloneElement(child, {
					...child.props,
					mouseX,
					size: iconSize,
					magnification: iconMagnification,
					disableMagnification,
					distance: iconDistance,
				});
			}

			return child;
		});

		return (
			<motion.div
				ref={ref}
				onMouseMove={(event) => mouseX.set(event.pageX)}
				onMouseLeave={() => mouseX.set(Infinity)}
				className={cn(appleDockVariants({ className }), {
					"items-start": direction === "top",
					"items-center": direction === "middle",
					"items-end": direction === "bottom",
				})}
				{...props}
			>
				{renderedChildren}
			</motion.div>
		);
	},
);

AppleDock.displayName = "AppleDock";

export interface AppleDockIconProps
	extends Omit<MotionProps & React.HTMLAttributes<HTMLDivElement>, "children"> {
	size?: number;
	magnification?: number;
	disableMagnification?: boolean;
	distance?: number;
	mouseX?: MotionValue<number>;
	className?: string;
	children?: React.ReactNode;
	props?: PropsWithChildren;
}

export const AppleDockIcon = ({
	size = DEFAULT_SIZE,
	magnification = DEFAULT_MAGNIFICATION,
	disableMagnification,
	distance = DEFAULT_DISTANCE,
	mouseX,
	className,
	children,
	...props
}: AppleDockIconProps) => {
	const ref = useRef<HTMLDivElement>(null);
	const padding = Math.max(6, size * 0.2);
	const fallbackMouseX = useMotionValue(Infinity);

	const distanceCalc = useTransform(
		mouseX ?? fallbackMouseX,
		(value: number) => {
			const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
			return value - bounds.x - bounds.width / 2;
		},
	);

	const targetSize = disableMagnification ? size : magnification;

	const sizeTransform = useTransform(
		distanceCalc,
		[-distance, 0, distance],
		[size, targetSize, size],
	);

	const scaleSize = useSpring(sizeTransform, {
		mass: 0.1,
		stiffness: 150,
		damping: 12,
	});

	return (
		<motion.div
			ref={ref}
			style={{ width: scaleSize, height: scaleSize, padding }}
			className={cn(
				"flex aspect-square cursor-pointer items-center justify-center rounded-full",
				disableMagnification &&
					"transition-colors hover:bg-muted-foreground/20",
				className,
			)}
			{...props}
		>
			<div>{children}</div>
		</motion.div>
	);
};

AppleDockIcon.displayName = "AppleDockIcon";
