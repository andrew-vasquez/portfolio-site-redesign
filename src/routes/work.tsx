import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowUpRight,
	ChartColumnIncreasing,
	ChevronRight,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Reveal } from "@/components/ui/reveal";
import { projectCards } from "@/lib/site-content";

export const Route = createFileRoute("/work")({
	component: Work,
	head: () => ({ meta: [{ title: "Andrew Vasquez | Work" }] }),
});

function Work() {
	return (
		<main className="page-wrap route-main">
			<Reveal>
				<GlassPanel className="surface-floating frost-panel rounded-[2.5rem] p-7 sm:p-10">
					<p className="section-label">Work</p>
					<div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
						<div>
							<h1 className="display-lg max-w-[12ch] font-semibold text-[var(--label)]">
								Placeholder case studies, already framed like finished product
								stories.
							</h1>
							<p className="lede mt-5 max-w-[36ch]">
								Replace these with your real projects and screenshots later. The
								layout, spacing, motion, and story hierarchy are already tuned
								for a polished recruiter review.
							</p>
						</div>
						<div className="surface-panel rounded-[2rem] p-5">
							<p className="text-tertiary m-0 text-xs uppercase tracking-[0.16em]">
								Presentation goals
							</p>
							<div className="mt-4 space-y-3 text-sm text-[var(--secondary-label)]">
								<p className="m-0">
									Each project can expand into an Apple-style story with crisp
									visuals, impact, and a clear role summary.
								</p>
								<p className="m-0">
									The current version proves the look and feel before you invest
									time writing case studies.
								</p>
							</div>
						</div>
					</div>
				</GlassPanel>
			</Reveal>

			<section className="page-section space-y-4">
				{projectCards.map((project, index) => (
					<Reveal key={project.title} delay={0.05 + index * 0.07}>
						<article className="card-lift group">
							<GlassPanel className="overflow-hidden rounded-[2.25rem] p-5 sm:p-6 lg:p-7">
								<div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
									<div
										className="relative min-h-[20rem] overflow-hidden rounded-[2rem] border hairline p-6"
										style={{
											background: `linear-gradient(180deg, color-mix(in srgb, ${project.tint} 10%, var(--system-background)), color-mix(in srgb, ${project.tint} 5%, var(--secondary-system-background)))`,
										}}
									>
										<div className="relative z-10 flex h-full flex-col justify-between">
											<div className="flex items-center justify-between gap-3">
												<span className="accent-pill rounded-full px-3 py-1 text-xs font-medium">
													{project.category}
												</span>
												<project.icon className="size-5 text-[var(--label)]/70" />
											</div>

											<div className="space-y-4">
												<div className="flex gap-3">
													{project.metrics.map((metric) => (
														<div
															key={metric.label}
															className="surface-panel rounded-[1.25rem] px-3 py-2"
														>
															<p className="text-tertiary m-0 text-[0.65rem] uppercase tracking-[0.16em]">
																{metric.label}
															</p>
															<p className="mt-1 mb-0 text-sm font-medium text-[var(--label)]">
																{metric.value}
															</p>
														</div>
													))}
												</div>
											</div>
										</div>
									</div>

									<div>
										<div className="flex flex-wrap items-center gap-3">
											<p className="m-0 text-sm font-medium text-[var(--secondary-label)]">
												{project.year}
											</p>
											<span className="h-1 w-1 rounded-full bg-[color:var(--tertiary-label)]" />
											<p className="m-0 text-sm font-medium text-[var(--secondary-label)]">
												{project.role}
											</p>
										</div>

										<h2 className="display-md mt-4 font-semibold text-[var(--label)] max-w-[11ch]">
											{project.title}
										</h2>

										<p className="body-copy mt-4 max-w-[58ch]">
											{project.summary}
										</p>

										<div className="mt-6 grid gap-3 sm:grid-cols-2">
											{project.highlights.map((highlight) => (
												<div
													key={highlight}
													className="meta-copy rounded-[1.5rem] border hairline px-4 py-3 text-[var(--secondary-label)]"
												>
													{highlight}
												</div>
											))}
										</div>

										<div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
											<button
												type="button"
												className="liquid-pill btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium sm:w-auto"
											>
												Placeholder case study
												<ChevronRight className="size-4" />
											</button>
											<span className="inline-flex w-full items-center justify-center gap-2 rounded-full border hairline px-4 py-2.5 text-sm text-[var(--secondary-label)] sm:w-auto">
												<ChartColumnIncreasing className="size-4" />
												Replace with real outcomes later
											</span>
										</div>
									</div>
								</div>
							</GlassPanel>
						</article>
					</Reveal>
				))}
			</section>

			<section className="page-section">
				<Reveal>
					<GlassPanel className="rounded-[2rem] p-6 sm:p-8">
						<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<p className="section-label">Next step</p>
								<p className="display-md mt-3 mb-0 font-semibold text-[var(--label)] max-w-[14ch]">
									Drop in your real screenshots and this page is
									presentation-ready.
								</p>
							</div>
							<a
								href="mailto:hello@example.com"
								className="section-link inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
							>
								Send assets later
								<ArrowUpRight className="size-4" />
							</a>
						</div>
					</GlassPanel>
				</Reveal>
			</section>
		</main>
	);
}
