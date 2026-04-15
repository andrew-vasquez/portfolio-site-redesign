import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowRight,
	BriefcaseBusiness,
	CirclePlay,
	CodeXml,
	Layers3,
	MoveUpRight,
	Sparkles,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Reveal } from "@/components/ui/reveal";
import { portfolioFacts, projectCards } from "@/lib/site-content";

export const Route = createFileRoute("/")({
	component: Home,
	head: () => ({
		meta: [{ title: "Andrew Vasquez | Home" }],
	}),
});

const storyNotes = [
	"Built to feel premium before anyone reads the project descriptions.",
	"Structured for recruiters first, then flexible enough for a more cinematic portfolio later.",
	"Using Apple-style semantic surfaces, restrained glass, and motion that supports the content instead of fighting it.",
] as const;

const capabilityNotes = [
	{
		title: "Visual hierarchy",
		body: "Large ideas land first. Supporting details stay quieter, narrower, and easier to scan.",
		icon: Layers3,
	},
	{
		title: "Motion vocabulary",
		body: "Dock inflation, pill feedback, and softer reveal timing give the UI a more coherent behavior system.",
		icon: CirclePlay,
	},
	{
		title: "Product framing",
		body: "The page speaks like a product launch, but keeps the structure practical for hiring managers.",
		icon: BriefcaseBusiness,
	},
] as const;

export function Home() {
	return (
		<main className="page-wrap route-main">
			<section className="hero-grid grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
				<Reveal className="hero-copy hero-panel surface-floating frost-panel overflow-hidden rounded-[2.5rem] p-7 sm:p-10">
					<div className="flex flex-wrap items-center gap-3">
						<span className="accent-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
							<Sparkles className="size-3.5" />
							Available for product engineering roles
						</span>
						<span className="text-secondary text-sm">
							Concept direction with placeholder content.
						</span>
					</div>

					<h1 className="display-title display-xl mt-5 max-w-[11.5ch] font-semibold text-[var(--label)] lg:max-w-[10.5ch]">
						Interfaces that feel calm, deliberate, and unmistakably product-led.
					</h1>

					<p className="lede mt-5 max-w-[32ch] sm:max-w-[34ch]">
						Andrew Vasquez is a frontend-focused engineer shaping premium
						digital products, motion systems, and portfolio experiences designed
						to feel finished before the case studies are even opened.
					</p>

					<div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
						<Link
							to="/work"
							className="liquid-pill btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium no-underline sm:w-auto"
						>
							Explore the work
							<ArrowRight className="size-4" />
						</Link>
						<Link
							to="/contact"
							className="liquid-pill btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium no-underline sm:w-auto"
						>
							Start a conversation
							<MoveUpRight className="size-4" />
						</Link>
					</div>

					<div className="mt-8 grid gap-3 sm:grid-cols-3">
						{portfolioFacts.map((fact, index) => (
							<Reveal key={fact.label} delay={0.12 + index * 0.08}>
								<GlassPanel className="rounded-[1.75rem] p-4">
									<p className="text-secondary m-0 text-xs font-medium tracking-[0.12em] uppercase">
										{fact.label}
									</p>
									<p className="mt-2 mb-0 text-2xl font-semibold tracking-[-0.04em] text-[var(--label)]">
										{fact.value}
									</p>
								</GlassPanel>
							</Reveal>
						))}
					</div>
				</Reveal>

				<Reveal delay={0.08}>
					<HeroVisual />
				</Reveal>
			</section>

			<section className="page-section story-stack">
				<Reveal>
					<div className="space-y-3 px-1 sm:px-2">
						<p className="section-label">Story</p>
						<h2 className="display-lg max-w-[11ch] font-semibold text-[var(--label)] sm:max-w-[10ch]">
							Made to read like a product story, not a list of sections.
						</h2>
						<p className="body-copy max-w-[48ch] sm:max-w-[52ch]">
							The goal is simple: present a portfolio with the pacing,
							hierarchy, and material restraint of an Apple-style product page
							while keeping it useful for real hiring conversations.
						</p>
					</div>
				</Reveal>

				<div className="grid gap-4">
					{storyNotes.map((note, index) => (
						<Reveal key={note} delay={0.08 + index * 0.06}>
							<GlassPanel className="rounded-[2rem] p-6 sm:p-7">
								<p className="body-copy-sm m-0 max-w-[56ch]">{note}</p>
							</GlassPanel>
						</Reveal>
					))}
				</div>
			</section>

			<section className="page-section grid gap-4 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
				<Reveal>
					<GlassPanel className="rounded-[2rem] p-6 sm:p-8">
						<p className="section-label">Design notes</p>
						<h2 className="display-md mt-4 max-w-[11ch] font-semibold text-[var(--label)]">
							Small multi-route now. Long-scroll cinema from here.
						</h2>
						<p className="body-copy-sm mt-4 mb-0 max-w-[50ch]">
							This home route now carries more of the atmosphere. The supporting
							pages still stay sharp and practical, but the first impression can
							breathe more like a product launch.
						</p>
					</GlassPanel>
				</Reveal>

				<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
					{capabilityNotes.map((item, index) => (
						<Reveal key={item.title} delay={0.1 + index * 0.08}>
							<GlassPanel className="h-full rounded-[2rem] p-6">
								<item.icon className="size-6 text-[var(--system-blue)]" />
								<h3 className="title-lg mt-6 font-semibold text-[var(--label)]">
									{item.title}
								</h3>
								<p className="body-copy-sm mt-3 mb-0">{item.body}</p>
							</GlassPanel>
						</Reveal>
					))}
				</div>
			</section>

			<section className="page-section">
				<Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<p className="section-label">Selected work</p>
						<h2 className="display-md mt-3 max-w-[15ch] font-semibold text-[var(--label)] sm:max-w-[13ch]">
							Three placeholder stories with the right presentation layer.
						</h2>
						<p className="body-copy-sm mt-3 max-w-[42ch]">
							A cleaner visual system for showing three to four projects without
							the section feeling sparse.
						</p>
					</div>
					<Link
						to="/work"
						className="section-link inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
					>
						View all projects
						<ArrowRight className="size-4" />
					</Link>
				</Reveal>

				<div className="mt-6 grid gap-4 lg:grid-cols-3">
					{projectCards.slice(0, 3).map((project, index) => (
						<Reveal key={project.title} delay={0.08 + index * 0.08}>
							<article className="card-lift group h-full">
								<GlassPanel className="h-full rounded-[2rem] p-5 sm:p-6">
									<div
										className="relative overflow-hidden rounded-[1.5rem] border hairline p-5"
										style={{
											background: `linear-gradient(180deg, color-mix(in srgb, ${project.tint} 9%, var(--system-background)), color-mix(in srgb, ${project.tint} 4%, var(--secondary-system-background)))`,
										}}
									>
										<div className="relative z-10 flex items-start justify-between gap-4">
											<div>
												<p className="text-tertiary m-0 text-xs font-medium uppercase tracking-[0.16em]">
													{project.year}
												</p>
												<h3 className="title-lg mt-2 max-w-[9ch] font-semibold text-[var(--label)]">
													{project.title}
												</h3>
											</div>
											<project.icon className="size-5 text-[var(--label)]/70" />
										</div>
										<p className="body-copy-sm relative z-10 mt-12 mb-0 max-w-[30ch]">
											{project.summary}
										</p>
									</div>

									<div className="mt-5 flex items-center justify-between gap-4">
										<div>
											<p className="text-tertiary m-0 text-xs uppercase tracking-[0.16em]">
												Role
											</p>
											<p className="mt-2 mb-0 text-sm font-medium text-[var(--label)]">
												{project.role}
											</p>
										</div>
										<Link
											to="/work"
											className="text-secondary inline-flex items-center gap-2 text-sm no-underline group-hover:text-[var(--label)]"
										>
											Case study layout
											<ArrowRight className="size-4" />
										</Link>
									</div>
								</GlassPanel>
							</article>
						</Reveal>
					))}
				</div>
			</section>

			<section className="page-section grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
				<Reveal>
					<GlassPanel className="rounded-[2rem] p-6 sm:p-8">
						<p className="section-label">Closer look</p>
						<h2 className="display-md mt-4 max-w-[12ch] font-semibold text-[var(--label)]">
							Ready for real content without changing the design language.
						</h2>
						<div className="mt-6 grid gap-4 sm:grid-cols-2">
							{[
								"Swap placeholder projects for real case studies and screenshots.",
								"Drop in a Bitmoji, portrait, or abstract avatar without changing layout.",
								"Keep the long-scroll home while the other routes hold details.",
								"Replace placeholder links and the site becomes portfolio-ready.",
							].map((item) => (
								<div
									key={item}
									className="rounded-[1.5rem] border hairline bg-[color:var(--secondary-system-background)] px-4 py-4 text-sm leading-7 text-[var(--secondary-label)]"
								>
									{item}
								</div>
							))}
						</div>
					</GlassPanel>
				</Reveal>

				<Reveal delay={0.08}>
					<GlassPanel className="rounded-[2rem] p-6 sm:p-7">
						<p className="section-label">Primary tools</p>
						<div className="mt-5 space-y-4">
							{[
								[
									"Bun + TanStack Start",
									"Fast local iteration, typed routing, strong app structure.",
								],
								[
									"Tailwind + shadcn structure",
									"Reusable UI primitives with cleaner theming and spacing control.",
								],
								[
									"Motion language",
									"Dock physics, pill feedback, and restrained reveal timing carried across the site.",
								],
								[
									"Apple semantic tokens",
									"Light and dark themes modeled after Apple system surfaces rather than generic gradients.",
								],
							].map(([title, desc]) => (
								<div
									key={title}
									className="flex gap-4 rounded-[1.25rem] border hairline bg-[color:var(--secondary-system-background)] p-4"
								>
									<CodeXml className="mt-1 size-5 text-[var(--system-blue)]" />
									<div>
										<p className="m-0 text-base font-medium text-[var(--label)]">
											{title}
										</p>
										<p className="text-secondary mt-1 mb-0 text-sm leading-7">
											{desc}
										</p>
									</div>
								</div>
							))}
						</div>
					</GlassPanel>
				</Reveal>
			</section>
		</main>
	);
}

function HeroVisual() {
	return (
		<GlassPanel className="hero-panel surface-floating frost-panel relative overflow-hidden rounded-[2.5rem] p-6 sm:p-8">
			<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_28%)] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_28%)]" />
			<div className="relative grid h-full gap-4">
				<div className="orbital-shadow rise-soft mx-auto grid aspect-square w-full max-w-[28rem] place-items-center rounded-[2.75rem] border hairline bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent)]">
					<div className="relative grid place-items-center">
						<div className="spin-orbit absolute inset-[-4.5rem] rounded-full border border-[color:var(--separator)]" />
						<div className="spin-orbit-reverse absolute inset-[-2.4rem] rounded-full border border-dashed border-[color:var(--separator)]/70" />
						<div className="surface-floating float-gentle relative flex size-44 items-center justify-center rounded-[2rem] text-center sm:size-52">
							<div>
								<p className="text-tertiary m-0 text-xs uppercase tracking-[0.16em]">
									Avatar slot
								</p>
								<p className="mt-3 mb-0 text-lg font-medium tracking-[-0.04em] text-[var(--label)]">
									Bitmoji or portrait
								</p>
							</div>
						</div>
					</div>
				</div>

				<div className="grid gap-3 sm:grid-cols-2">
					{[
						[
							"Signal",
							"The page now opens like a product story instead of stopping at a hero.",
						],
						[
							"Next move",
							"If you do not like the long-scroll home direction, I can revert only this route cleanly.",
						],
					].map(([title, body], index) => (
						<div
							key={title}
							className="surface-panel rise-soft rounded-[1.75rem] p-4"
							style={{ animationDelay: `${180 + index * 80}ms` }}
						>
							<p className="m-0 text-sm font-medium text-[var(--label)]">
								{title}
							</p>
							<p className="text-secondary mt-2 mb-0 text-sm leading-7">
								{body}
							</p>
						</div>
					))}
				</div>
			</div>
		</GlassPanel>
	);
}
