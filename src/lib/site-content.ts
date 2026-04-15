import { AudioWaveform, Blocks, LayoutPanelLeft, Palette } from "lucide-react";

export const portfolioFacts = [
	{ label: "Routes", value: "4 focused pages" },
	{ label: "Projects", value: "3 placeholder case studies" },
	{ label: "Theme system", value: "Apple light and dark semantics" },
];

export const projectCards = [
	{
		title: "Luma Commerce OS",
		year: "2026",
		role: "Lead Frontend Engineer",
		category: "E-commerce platform",
		summary:
			"A premium storefront and operations dashboard concept designed to feel fast, clear, and expensive without becoming visually loud.",
		tint: "rgba(10,132,255,0.7)",
		glow: "rgba(10,132,255,0.28)",
		icon: LayoutPanelLeft,
		metrics: [
			{ label: "Timeline", value: "8 weeks" },
			{ label: "Focus", value: "Conversion + UX" },
		],
		highlights: [
			"Introduced a tighter content hierarchy for shopping flows.",
			"Reframed metrics and controls into calmer dashboard surfaces.",
			"Built reusable motion patterns for navigation and state changes.",
		],
	},
	{
		title: "Signal Notes",
		year: "2025",
		role: "Product Engineer",
		category: "AI productivity app",
		summary:
			"A quiet writing and capture environment with soft expansion states, search-first interactions, and a more deliberate information rhythm.",
		tint: "rgba(94,92,230,0.7)",
		glow: "rgba(94,92,230,0.24)",
		icon: AudioWaveform,
		metrics: [
			{ label: "Surface", value: "Multi-device" },
			{ label: "North star", value: "Retention" },
		],
		highlights: [
			"Used semantic surface layers to reduce UI noise while preserving depth.",
			"Designed transitions inspired by Spotlight and expanding media controls.",
			"Created a cleaner onboarding rhythm with fewer abrupt state changes.",
		],
	},
	{
		title: "Northstar Studio",
		year: "2024",
		role: "Designer-Engineer",
		category: "Portfolio system",
		summary:
			"A personal brand and studio concept built around editorial storytelling, restrained glass surfaces, and cinematic section reveals.",
		tint: "rgba(255,55,95,0.72)",
		glow: "rgba(255,55,95,0.22)",
		icon: Palette,
		metrics: [
			{ label: "Goal", value: "Get hired" },
			{ label: "Style", value: "Editorial" },
		],
		highlights: [
			"Balanced personality with a recruiter-friendly structure.",
			"Reserved space for avatar art, motion references, and future case studies.",
			"Built a system ready to evolve into a long-scroll landing page.",
		],
	},
	{
		title: "Frame Systems",
		year: "2023",
		role: "Frontend Platform",
		category: "Design system",
		summary:
			"A component and token library focused on cross-product consistency, faster launches, and cleaner interaction states.",
		tint: "rgba(100,210,255,0.7)",
		glow: "rgba(100,210,255,0.24)",
		icon: Blocks,
		metrics: [
			{ label: "Outcome", value: "Scale" },
			{ label: "Scope", value: "Shared UI" },
		],
		highlights: [
			"Translated product requirements into reusable primitives instead of one-off pages.",
			"Improved consistency for borders, spacing, shadows, and motion timing.",
			"Created a stronger baseline for future product teams and experiments.",
		],
	},
] as const;

export const aboutPillars = [
	{
		title: "Product intuition",
		icon: "PersonStanding",
		description:
			"You can position this section around taste, speed, and the ability to shape UX beyond implementation tickets.",
	},
	{
		title: "Frontend systems",
		icon: "PanelsTopLeft",
		description:
			"Use this area to talk about component architecture, theming, design systems, and keeping complexity under control.",
	},
	{
		title: "Motion sensitivity",
		icon: "BrainCircuit",
		description:
			"This site is already set up to communicate that you care about timing, transitions, and how interfaces feel in motion.",
	},
	{
		title: "Attention to detail",
		icon: "ScanSearch",
		description:
			"The layout intentionally suggests polish, taste, and care before anyone reads the final copy.",
	},
] as const;

export const profileNotes = [
	{
		title: "What this route should eventually say",
		body: "A concise story about how you work, the kinds of products you want to build, and what makes your approach different.",
	},
	{
		title: "What this route already says visually",
		body: "That you value clarity, restraint, and premium interaction design more than trend-driven clutter.",
	},
	{
		title: "What can be swapped in later",
		body: "Your portrait or Bitmoji, real experience details, specific strengths, and a tighter personal point of view.",
	},
] as const;

export const contactChannels = [
	{
		label: "Email",
		value: "hello@example.com",
		href: "mailto:hello@example.com",
		icon: "Mail",
		external: false,
	},
	{
		label: "GitHub",
		value: "github.com/yourhandle",
		href: "https://github.com/yourhandle",
		icon: "Github",
		external: true,
	},
	{
		label: "LinkedIn",
		value: "linkedin.com/in/yourhandle",
		href: "https://linkedin.com/in/yourhandle",
		icon: "Linkedin",
		external: true,
	},
	{
		label: "Resume",
		value: "Resume placeholder.pdf",
		href: "#",
		icon: "FileText",
		external: false,
	},
	{
		label: "Location",
		value: "Remote-friendly / placeholder city",
		href: "#",
		icon: "MapPin",
		external: false,
	},
] as const;
