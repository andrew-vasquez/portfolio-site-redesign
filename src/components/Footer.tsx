export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="px-4 pb-10 pt-2 sm:pb-12 sm:pt-4">
			<div className="page-wrap surface-panel rounded-[2rem] px-6 py-6 text-sm text-[var(--secondary-label)] sm:px-8">
				<div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
					<div className="space-y-2">
						<p className="section-label">Portfolio concept</p>
						<p className="title-lg m-0 max-w-[24ch] font-semibold text-[var(--label)]">
							Crafted to feel calm, precise, and unmistakably product-minded.
						</p>
					</div>
					<div className="flex flex-wrap gap-4 text-sm">
						<a
							href="https://github.com/yourhandle"
							target="_blank"
							rel="noreferrer"
							className="no-underline hover:text-[var(--label)]"
						>
							GitHub
						</a>
						<a
							href="https://linkedin.com/in/yourhandle"
							target="_blank"
							rel="noreferrer"
							className="no-underline hover:text-[var(--label)]"
						>
							LinkedIn
						</a>
						<a
							href="mailto:hello@example.com"
							className="no-underline hover:text-[var(--label)]"
						>
							hello@example.com
						</a>
					</div>
				</div>
				<div className="mt-6 flex flex-col gap-2 border-t hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
					<p className="meta-copy m-0 max-w-[42ch]">
						&copy; {year} Andrew Vasquez. Placeholder content ready to replace.
					</p>
					<p className="meta-copy m-0 max-w-[44ch]">
						Built with Bun, TanStack Start, Tailwind, Motion, and shadcn
						structure.
					</p>
				</div>
			</div>
		</footer>
	);
}
