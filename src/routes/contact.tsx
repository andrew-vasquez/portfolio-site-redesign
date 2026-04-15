import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowUpRight,
	FileText,
	Github,
	Linkedin,
	Mail,
	MapPin,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Reveal } from "@/components/ui/reveal";
import { contactChannels } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
	component: Contact,
	head: () => ({ meta: [{ title: "Andrew Vasquez | Contact" }] }),
});

function Contact() {
	return (
		<main className="page-wrap route-main">
			<section className="content-grid-2">
				<Reveal>
					<GlassPanel className="surface-floating frost-panel rounded-[2.5rem] p-7 sm:p-10">
						<p className="section-label">Contact</p>
						<h1 className="display-lg mt-4 max-w-[11ch] font-semibold text-[var(--label)]">
							The recruiter-friendly finish: one clear place to say hello.
						</h1>
						<p className="lede mt-5 max-w-[34ch]">
							The links below are placeholders, but the structure is ready for
							your real email, GitHub, LinkedIn, resume, and location the moment
							you want to swap them in.
						</p>

						<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
							<a
								href="mailto:hello@example.com"
								className="liquid-pill btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium no-underline sm:w-auto"
							>
								Email Andrew
								<ArrowUpRight className="size-4" />
							</a>
							<a
								href="https://linkedin.com/in/yourhandle"
								target="_blank"
								rel="noreferrer"
								className="liquid-pill btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium no-underline sm:w-auto"
							>
								Open LinkedIn
								<Linkedin className="size-4" />
							</a>
						</div>
					</GlassPanel>
				</Reveal>

				<Reveal delay={0.08}>
					<GlassPanel className="rounded-[2.5rem] p-6 sm:p-8">
						<div className="grid gap-4">
							{contactChannels.map((channel, index) => (
								<Reveal key={channel.label} delay={0.12 + index * 0.07}>
									<a
										href={channel.href}
										target={channel.external ? "_blank" : undefined}
										rel={channel.external ? "noreferrer" : undefined}
										className="list-item-lift group flex items-center justify-between rounded-[1.75rem] border hairline px-4 py-4 no-underline"
									>
										<div className="flex items-center gap-4">
											<span className="surface-panel inline-flex size-11 items-center justify-center rounded-full">
												<ContactIcon name={channel.icon} />
											</span>
											<div>
												<p className="m-0 text-sm font-medium text-[var(--label)]">
													{channel.label}
												</p>
												<p className="body-copy-sm mt-1 mb-0 max-w-[28ch]">
													{channel.value}
												</p>
											</div>
										</div>
										<ArrowUpRight className="size-4 text-[var(--secondary-label)] group-hover:text-[var(--label)]" />
									</a>
								</Reveal>
							))}
						</div>
					</GlassPanel>
				</Reveal>
			</section>
		</main>
	);
}

function ContactIcon({ name }: { name: string }) {
	const Icon = { Mail, Github, Linkedin, FileText, MapPin }[name] ?? Mail;
	return <Icon className="size-4 text-[var(--system-blue)]" />;
}
