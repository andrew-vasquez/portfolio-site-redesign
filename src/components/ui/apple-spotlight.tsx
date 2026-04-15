"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
	Activity,
	Calendar,
	ChevronRight,
	Files,
	Folder,
	Globe,
	Image,
	LayoutGrid,
	Mail,
	MessageSquare,
	Music,
	Search,
	Settings,
	StickyNote,
	Terminal,
	Twitter,
} from "lucide-react";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Shortcut {
	label: string;
	icon: React.ReactNode;
	link: string;
}

interface SearchResult {
	icon: React.ReactNode;
	label: string;
	description: string;
	link: string;
}

const SVGFilter = () => {
	return (
		<svg width="0" height="0" aria-hidden="true" focusable="false">
			<filter id="blob">
				<feGaussianBlur stdDeviation="10" in="SourceGraphic" />
				<feColorMatrix
					values="
      1 0 0 0 0
      0 1 0 0 0
      0 0 1 0 0
      0 0 0 18 -9
    "
					result="blob"
				/>
				<feBlend in="SourceGraphic" in2="blob" />
			</filter>
		</svg>
	);
};

interface ShortcutButtonProps {
	icon: React.ReactNode;
	link: string;
}

const ShortcutButton = ({ icon, link }: ShortcutButtonProps) => {
	return (
		<a href={link} target="_blank" rel="noreferrer">
			<div className="cursor-pointer rounded-full opacity-30 transition-[opacity,box-shadow] duration-200 hover:opacity-100 hover:shadow-lg">
				<div className="flex size-16 aspect-square items-center justify-center">
					{icon}
				</div>
			</div>
		</a>
	);
};

interface SpotlightPlaceholderProps {
	text: string;
	className?: string;
}

const SpotlightPlaceholder = ({
	text,
	className,
}: SpotlightPlaceholderProps) => {
	return (
		<motion.div
			layout
			className={cn(
				"pointer-events-none absolute z-10 flex items-center text-gray-500",
				className,
			)}
		>
			<AnimatePresence mode="popLayout">
				<motion.p
					layoutId={`placeholder-${text}`}
					key={`placeholder-${text}`}
					initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
					animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
					exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
					transition={{ duration: 0.2, ease: "easeOut" }}
				>
					{text}
				</motion.p>
			</AnimatePresence>
		</motion.div>
	);
};

interface SpotlightInputProps {
	placeholder: string;
	hidePlaceholder: boolean;
	value: string;
	onChange: (value: string) => void;
	placeholderClassName?: string;
}

const SpotlightInput = ({
	placeholder,
	hidePlaceholder,
	value,
	onChange,
	placeholderClassName,
}: SpotlightInputProps) => {
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	return (
		<div className="flex h-16 w-full items-center justify-start gap-2 px-6">
			<motion.div layoutId="search-icon">
				<Search />
			</motion.div>
			<div className="relative flex-1 text-2xl">
				{!hidePlaceholder && (
					<SpotlightPlaceholder
						text={placeholder}
						className={placeholderClassName}
					/>
				)}

				<motion.input
					ref={inputRef}
					layout="position"
					type="text"
					value={value}
					onChange={(event) => onChange(event.target.value)}
					className="w-full bg-transparent outline-none ring-0"
				/>
			</div>
		</div>
	);
};

interface SearchResultCardProps extends SearchResult {
	isLast: boolean;
}

const SearchResultCard = ({
	icon,
	label,
	description,
	link,
	isLast,
}: SearchResultCardProps) => {
	return (
		<a
			href={link}
			target="_blank"
			rel="noreferrer"
			className="group/card w-full overflow-hidden"
		>
			<div
				className={cn(
					"flex w-full items-center justify-start gap-3 rounded-xl px-2 py-2 text-black hover:bg-white hover:shadow-md",
					isLast && "rounded-b-3xl",
				)}
			>
				<div className="flex size-8 aspect-square items-center justify-center [&_svg]:size-6 [&_svg]:stroke-[1.5]">
					{icon}
				</div>
				<div className="flex flex-col">
					<p className="font-medium">{label}</p>
					<p className="text-xs opacity-50">{description}</p>
				</div>
				<div className="flex flex-1 items-center justify-end opacity-0 transition-opacity duration-200 group-hover/card:opacity-100">
					<ChevronRight className="size-6" />
				</div>
			</div>
		</a>
	);
};

interface SearchResultsContainerProps {
	searchResults: SearchResult[];
	onHover: (index: number | null) => void;
}

const SearchResultsContainer = ({
	searchResults,
	onHover,
}: SearchResultsContainerProps) => {
	return (
		<motion.div
			layout
			onMouseLeave={() => onHover(null)}
			className="flex max-h-96 w-full flex-col overflow-y-auto border-t bg-neutral-100 px-2 py-2"
		>
			{searchResults.map((result, index) => {
				return (
					<motion.div
						key={`search-result-${result.label}`}
						onMouseEnter={() => onHover(index)}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ delay: index * 0.1, duration: 0.2, ease: "easeOut" }}
					>
						<SearchResultCard
							{...result}
							isLast={index === searchResults.length - 1}
						/>
					</motion.div>
				);
			})}
		</motion.div>
	);
};

interface AppleSpotlightProps {
	shortcuts?: Shortcut[];
	isOpen?: boolean;
	handleClose?: () => void;
}

const searchResults: SearchResult[] = [
	{
		icon: <Twitter />,
		label: "Twitter",
		description: "Follow me on Twitter",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Globe />,
		label: "Safari",
		description: "Open Safari web browser",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Mail />,
		label: "Mail",
		description: "Open Mail application",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Calendar />,
		label: "Calendar",
		description: "View your calendar events",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <StickyNote />,
		label: "Notes",
		description: "Open Notes application",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Image />,
		label: "Photos",
		description: "Browse your photo library",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Settings />,
		label: "System Settings",
		description: "Open System Preferences",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Terminal />,
		label: "Terminal",
		description: "Open Terminal application",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Folder />,
		label: "Finder",
		description: "Open Finder file manager",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <MessageSquare />,
		label: "Messages",
		description: "Open Messages application",
		link: "https://x.com/samitkapoorr",
	},
	{
		icon: <Music />,
		label: "Music",
		description: "Open Music application",
		link: "https://x.com/samitkapoorr",
	},
];

export const AppleSpotlight = ({
	shortcuts = [
		{ label: "Apps", icon: <LayoutGrid />, link: "/docs/components" },
		{ label: "Files", icon: <Folder />, link: "/docs/texts" },
		{ label: "Actions", icon: <Activity />, link: "/docs/buttons" },
		{ label: "Clipboard", icon: <Files />, link: "/docs/backgrounds" },
	],
	isOpen = true,
	handleClose = () => {},
}: AppleSpotlightProps) => {
	const [hovered, setHovered] = useState(false);
	const [hoveredSearchResult, setHoveredSearchResult] = useState<number | null>(
		null,
	);
	const [hoveredShortcut, setHoveredShortcut] = useState<number | null>(null);
	const [searchValue, setSearchValue] = useState("");

	return (
		<AnimatePresence mode="wait">
			{isOpen && (
				<motion.div
					initial={{
						opacity: 0,
						filter: "blur(20px) url(#blob)",
						scaleX: 1.3,
						scaleY: 1.1,
						y: -10,
					}}
					animate={{
						opacity: 1,
						filter: "blur(0px) url(#blob)",
						scaleX: 1,
						scaleY: 1,
						y: 0,
					}}
					exit={{
						opacity: 0,
						filter: "blur(20px) url(#blob)",
						scaleX: 1.3,
						scaleY: 1.1,
						y: 10,
					}}
					transition={{ stiffness: 550, damping: 50, type: "spring" }}
					className="fixed inset-0 z-50 flex flex-col items-center justify-center"
					onClick={handleClose}
				>
					<SVGFilter />

					{/* biome-ignore lint/a11y/noStaticElementInteractions: wrapper intentionally absorbs overlay clicks while child controls stay interactive. */}
					<div
						onMouseEnter={() => setHovered(true)}
						onMouseLeave={() => {
							setHovered(false);
							setHoveredShortcut(null);
						}}
						onClick={(event) => event.stopPropagation()}
						onKeyDown={(event) => {
							if (event.key === "Escape") {
								event.stopPropagation();
							}
						}}
						style={{ filter: "url(#blob)" }}
						className={cn(
							"group z-20 flex w-full max-w-3xl items-center justify-end gap-4",
							"[&>div]:rounded-full [&>div]:bg-neutral-100 [&>div]:text-black [&>div]:backdrop-blur-xl",
							"[&_svg]:size-7 [&_svg]:stroke-[1.4]",
						)}
					>
						<AnimatePresence mode="popLayout">
							<motion.div
								layoutId="search-input-container"
								transition={{
									layout: { duration: 0.5, type: "spring", bounce: 0.2 },
								}}
								style={{ borderRadius: "30px" }}
								className="relative z-10 flex h-full w-full flex-col items-center justify-start overflow-hidden border shadow-lg"
							>
								<SpotlightInput
									placeholder={
										hoveredShortcut !== null
											? shortcuts[hoveredShortcut].label
											: hoveredSearchResult !== null
												? searchResults[hoveredSearchResult].label
												: "Search"
									}
									placeholderClassName={
										hoveredSearchResult !== null
											? "bg-white text-black"
											: "text-gray-500"
									}
									hidePlaceholder={
										!(hoveredSearchResult !== null || !searchValue)
									}
									value={searchValue}
									onChange={setSearchValue}
								/>

								{searchValue && (
									<SearchResultsContainer
										searchResults={searchResults}
										onHover={setHoveredSearchResult}
									/>
								)}
							</motion.div>
							{hovered &&
								!searchValue &&
								shortcuts.map((shortcut, index) => (
									<motion.div
										key={`shortcut-${shortcut.label}`}
										onMouseEnter={() => setHoveredShortcut(index)}
										layout
										initial={{ scale: 0.7, x: -1 * (64 * (index + 1)) }}
										animate={{ scale: 1, x: 0 }}
										exit={{
											scale: 0.7,
											x:
												1 *
												(16 * (shortcuts.length - index - 1) +
													64 * (shortcuts.length - index - 1)),
										}}
										transition={{
											duration: 0.8,
											type: "spring",
											bounce: 0.2,
											delay: index * 0.05,
										}}
										className="cursor-pointer rounded-full"
									>
										<ShortcutButton icon={shortcut.icon} link={shortcut.link} />
									</motion.div>
								))}
						</AnimatePresence>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};
