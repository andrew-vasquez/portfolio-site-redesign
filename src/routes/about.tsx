import { createFileRoute } from "@tanstack/react-router";
import {
	BrainCircuit,
	Orbit,
	PanelsTopLeft,
	PersonStanding,
	ScanSearch,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Reveal } from "@/components/ui/reveal";
import { aboutPillars, profileNotes } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
	component: About,
	head: () => ({ meta: [{ title: "Andrew Vasquez | About" }] }),
});

function About() {
	return (
		<main className="page-wrap route-main">
			<section className="content-grid-2 lg:grid-cols-[0.92fr_1.08fr]">
				<Reveal>
					<GlassPanel className="h-full rounded-[2.5rem] p-7 sm:p-9">
						<p className="section-label">About</p>
						<h1 className="display-lg mt-4 max-w-[11ch] font-semibold text-[var(--label)]">
							Product-minded frontend work with room for personality.
						</h1>
						<p className="lede mt-5 max-w-[35ch]">
							This route is designed to hold your actual story later: how you
							think, what you value, and why your projects feel considered
							instead of merely finished.
						</p>

						<div className="mt-8 grid gap-3">
							{profileNotes.map((note, index) => (
								<Reveal key={note.title} delay={0.1 + index * 0.08}>
									<div className="rounded-[1.5rem] border hairline p-4">
										<p className="m-0 text-sm font-medium text-[var(--label)]">
											{note.title}
										</p>
										<p className="body-copy-sm mt-2 mb-0">{note.body}</p>
									</div>
								</Reveal>
							))}
						</div>
					</GlassPanel>
				</Reveal>

				<Reveal delay={0.08}>
					<GlassPanel className="relative overflow-hidden rounded-[2.5rem] p-7 sm:p-9">
						<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(10,132,255,0.14),transparent_36%)]" />
						<div className="surface-floating rise-soft relative mx-auto flex min-h-[28rem] w-full max-w-[30rem] flex-col justify-between rounded-[2.5rem] p-6">
							<div className="flex items-center justify-between gap-3">
								<p className="text-tertiary m-0 text-xs uppercase tracking-[0.16em]">
									Profile module
								</p>
								<span className="accent-pill rounded-full px-3 py-1 text-xs font-medium">
									Drop in later
								</span>
							</div>

							<div className="flex flex-1 items-center justify-center py-10">
								<div className="orbital-shadow surface-panel grid size-52 place-items-center rounded-[2rem] text-center">
									<div>
										<p className="m-0 text-sm font-medium text-[var(--label)]">
											Bitmoji / portrait / silhouette
										</p>
										<p className="text-secondary mt-2 mb-0 text-sm">
											Reserved visual anchor for the finished about page.
										</p>
									</div>
								</div>
							</div>

							<div className="grid gap-3 sm:grid-cols-2">
								{[
									["Based on", "Real Apple-like light/dark semantic surfaces."],
									[
										"Designed for",
										"Hiring managers who skim quickly and remember polish.",
									],
								].map(([title, body]) => (
									<div
										key={title}
										className="rounded-[1.5rem] border hairline p-4"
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
				</Reveal>
			</section>

			<section className="page-section">
				<Reveal>
					<p className="section-label">Working style</p>
					<h2 className="display-md mt-3 font-semibold text-[var(--label)] max-w-[14ch]">
						Four qualities this portfolio is already designed to communicate.
					</h2>
				</Reveal>

				<div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
					{aboutPillars.map((pillar, index) => (
						<Reveal key={pillar.title} delay={0.08 + index * 0.08}>
							<GlassPanel className="h-full rounded-[2rem] p-6">
								<PillarIcon name={pillar.icon} />
								<h3 className="title-lg mt-6 font-semibold text-[var(--label)]">
									{pillar.title}
								</h3>
								<p className="body-copy-sm mt-3 mb-0">{pillar.description}</p>
							</GlassPanel>
						</Reveal>
					))}
				</div>
			</section>
		</main>
	);
}

function PillarIcon({ name }: { name: string }) {
	const Icon =
		{
			PersonStanding,
			PanelsTopLeft,
			BrainCircuit,
			ScanSearch,
			Orbit,
		}[name] ?? Orbit;

	return <Icon className="size-6 text-[var(--system-blue)]" />;
}
