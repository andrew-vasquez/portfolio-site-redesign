import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
	return (
		<header className="sticky top-0 z-50 px-3 pt-2 sm:px-4 sm:pt-4">
			<nav className="page-wrap surface-floating flex flex-wrap items-center gap-2 rounded-[1.5rem] px-3 py-2 sm:gap-4 sm:rounded-[2rem] sm:px-5 sm:py-3">
				<h1 className="m-0 flex-shrink-0 text-base font-semibold tracking-tight">
					<Link
						to="/"
						className="inline-flex items-center gap-2 rounded-full px-1 py-1 text-sm text-[var(--label)] no-underline"
					>
						<span className="inline-flex size-8 items-center justify-center rounded-full border border-[color:var(--separator)] bg-[color:var(--secondary-system-background)] text-[color:var(--label)] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] dark:border-transparent dark:bg-[color:var(--label)] dark:text-[color:var(--system-background)] dark:shadow-none sm:size-9">
							AV
						</span>
						<span className="hidden text-sm font-medium sm:inline">
							Andrew Vasquez
						</span>
					</Link>
				</h1>

				<div className="order-3 grid w-full grid-cols-4 items-center gap-0.5 border-t hairline pt-1.5 text-center text-[0.92rem] font-medium text-[var(--secondary-label)] sm:order-2 sm:ml-4 sm:flex sm:w-auto sm:flex-1 sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1 sm:border-t-0 sm:pt-0 sm:text-sm sm:text-left">
					<Link
						to="/"
						className="nav-pill justify-center px-1.5 py-1.5 sm:justify-start sm:px-3 sm:py-2"
						activeProps={{ className: "nav-pill is-active" }}
					>
						<span>Home</span>
					</Link>
					<Link
						to="/work"
						className="nav-pill justify-center px-1.5 py-1.5 sm:justify-start sm:px-3 sm:py-2"
						activeProps={{ className: "nav-pill is-active" }}
					>
						<span>Work</span>
					</Link>
					<Link
						to="/about"
						className="nav-pill justify-center px-1.5 py-1.5 sm:justify-start sm:px-3 sm:py-2"
						activeProps={{ className: "nav-pill is-active" }}
					>
						<span>About</span>
					</Link>
					<Link
						to="/contact"
						className="nav-pill justify-center px-1.5 py-1.5 sm:justify-start sm:px-3 sm:py-2"
						activeProps={{ className: "nav-pill is-active" }}
					>
						<span>Contact</span>
					</Link>
				</div>

				<div className="order-2 ml-auto flex items-center gap-1.5 sm:w-auto sm:justify-end sm:gap-2">
					<a
						href="https://www.apple.com"
						target="_blank"
						rel="noreferrer"
						className="liquid-pill hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--secondary-label)] no-underline md:inline-flex"
					>
						Motion refs
						<ArrowUpRight className="size-4" />
					</a>
					<ThemeToggle />
					<Link
						to="/contact"
						className="liquid-pill accent-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium no-underline sm:gap-2 sm:px-4 sm:py-2"
					>
						<Sparkles className="size-3.5 sm:size-4" />
						<span className="hidden sm:inline">Start a conversation</span>
						<span className="sm:hidden">Contact</span>
					</Link>
				</div>
			</nav>
		</header>
	);
}
