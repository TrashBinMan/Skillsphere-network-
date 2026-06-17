import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import mediumLogo from "../media/medium_logo.png";
import Footer from "../src/components/Footer";
import "./star_background.css";
import "./homepage.css";
import "./communitypage.css";

export default function CommunityPage() {
	const canvasRef = useRef(null);
	const navigate = useNavigate();
	const [activeFilter, setActiveFilter] = useState("All");
	const [zoekterm, setZoekterm] = useState("");

	const filterOptions = ["All", "JavaScript", "TypeScript", "Python", "React", "HTML/CSS", "C#", "C++"];

	const filterAccentClass = {
		All: "community-filter-chip-all",
		JavaScript: "community-filter-chip-javascript",
		TypeScript: "community-filter-chip-typescript",
		Python: "community-filter-chip-python",
		React: "community-filter-chip-react",
		"HTML/CSS": "community-filter-chip-htmlcss",
		"C#": "community-filter-chip-csharp",
		"C++": "community-filter-chip-cpp",
	};

	const servers = [
		{ name: "Frontend Forge", members: "18.4K", stack: ["JavaScript", "React"], accent: "javascript" },
		{ name: "TS Architecture Hub", members: "12.1K", stack: ["TypeScript", "React"], accent: "typescript" },
		{ name: "Python Builders", members: "15.7K", stack: ["Python"], accent: "python" },
		{ name: "Realtime JS", members: "9.3K", stack: ["JavaScript"], accent: "javascript" },
		{ name: "React UI Collective", members: "21.2K", stack: ["React", "TypeScript"], accent: "react" },
		{ name: "Automation Guild", members: "8.8K", stack: ["Python", "TypeScript"], accent: "python" },
		{ name: "Semantic Layout Lab", members: "10.6K", stack: ["HTML/CSS"], accent: "htmlcss" },
		{ name: "Design Systems Crew", members: "13.9K", stack: ["HTML/CSS", "React"], accent: "htmlcss" },
		{ name: "DotNet Architects", members: "11.4K", stack: ["C#"], accent: "csharp" },
		{ name: "Unity Dev Lounge", members: "17.1K", stack: ["C#"], accent: "csharp" },
		{ name: "Modern C++ Engine", members: "9.7K", stack: ["C++"], accent: "cpp" },
		{ name: "Systems Core", members: "7.9K", stack: ["C++", "Python"], accent: "cpp" },
	];

	const visibleServers = servers.filter((server) => {
		const matchesFilter = activeFilter === "All" || server.stack.includes(activeFilter);
		const zoekLower = zoekterm.trim().toLowerCase();
		const matchesSearch =
			zoekLower === "" ||
			server.name.toLowerCase().includes(zoekLower) ||
			server.stack.some((tag) => tag.toLowerCase().includes(zoekLower));

		return matchesFilter && matchesSearch;
	});

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");

		if (!canvas || !ctx) return undefined;

		const starColors = ["#ffffff", "#c4b5fd", "#bfdbfe", "#a5f3fc", "#e0c4ff", "#93c5fd"];

		let stars = [];
		let brightStars = [];
		let animId;

		function buildStars() {
			stars = Array.from({ length: 280 }, () => ({
				x: Math.random() * canvas.width,
				y: Math.random() * canvas.height,
				baseR: Math.random() * 1.3 + 0.2,
				color: starColors[Math.floor(Math.random() * starColors.length)],
				baseAlpha: Math.random() * 0.5 + 0.35,
				speed: Math.random() * 0.0006 + 0.0002,
				offset: Math.random() * Math.PI * 2,
				breathAmt: Math.random() * 0.55 + 0.2,
			}));

			brightStars = [
				{ rx: 0.34, ry: 0.15, r: 2.2, color: "#fff" },
				{ rx: 0.75, ry: 0.29, r: 1.9, color: "#e0c4ff" },
				{ rx: 0.13, ry: 0.62, r: 1.8, color: "#bfdbfe" },
				{ rx: 0.91, ry: 0.45, r: 2.0, color: "#fff" },
				{ rx: 0.5, ry: 0.78, r: 1.7, color: "#a5f3fc" },
				{ rx: 0.22, ry: 0.93, r: 1.9, color: "#c4b5fd" },
			].map((star) => ({
				...star,
				speed: Math.random() * 0.00035 + 0.00015,
				offset: Math.random() * Math.PI * 2,
			}));
		}

		function resize() {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
			buildStars();
		}

		resize();

		let tick = 0;

		function draw() {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			tick += 1;

			for (const star of stars) {
				const breath = Math.sin(tick * star.speed * 2 * Math.PI * 60 + star.offset);
				const alpha = star.baseAlpha + breath * star.breathAmt * 0.4;
				const radius = star.baseR + breath * star.breathAmt * 0.5;

				ctx.beginPath();
				ctx.arc(star.x, star.y, Math.max(0.1, radius), 0, Math.PI * 2);
				ctx.fillStyle = star.color;
				ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
				ctx.fill();
			}

			for (const star of brightStars) {
				const x = star.rx * canvas.width;
				const y = star.ry * canvas.height;
				const breath = Math.sin(tick * star.speed * 2 * Math.PI * 60 + star.offset);
				const alpha = 0.7 + breath * 0.28;
				const radius = star.r + breath * 0.8;

				const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 4);
				glow.addColorStop(0, star.color);
				glow.addColorStop(1, "transparent");

				ctx.beginPath();
				ctx.arc(x, y, radius * 4, 0, Math.PI * 2);
				ctx.fillStyle = glow;
				ctx.globalAlpha = alpha * 0.3;
				ctx.fill();

				ctx.beginPath();
				ctx.arc(x, y, Math.max(0.5, radius), 0, Math.PI * 2);
				ctx.fillStyle = star.color;
				ctx.globalAlpha = Math.min(1, alpha);
				ctx.fill();
			}

			ctx.globalAlpha = 1;
			animId = requestAnimationFrame(draw);
		}

		draw();
		window.addEventListener("resize", resize);

		return () => {
			cancelAnimationFrame(animId);
			window.removeEventListener("resize", resize);
		};
	}, []);

	return (
		<div className="communitypage-root">
			<div className="space-wrapper" aria-hidden="true">
				<div className="space-bg" />
				<div className="space-nebula space-n1" />
				<div className="space-nebula space-n2" />
				<div className="space-nebula space-n3" />
				<div className="space-nebula space-n4" />
				<canvas ref={canvasRef} className="space-canvas" />
			</div>
			

			<nav aria-label="Primary navigation">
				<Link to="/" className="logo" aria-label="Go to home">
					<img src={mediumLogo} alt="Devspace logo" className="logo-img" />
				</Link>

				<ul>
					<li><a href="#">Discover</a></li>
					<li><Link to="/community">Community</Link></li>
					<li><Link to="/events">Events</Link></li>
					<li><a href="#">Blog</a></li>
				</ul>

				<button className="subscribe-btn" onClick={() => navigate('/subpage')}>
					Subscribe <span className="star">✦</span>
				</button>

				<button className="cta-btn" onClick={() => navigate('/signin')}>Sign in -&gt;</button>
			</nav>

			<main className="communitypage-content">
				<section className="communitypage-hero">
					<div className="community-arc-wrap" aria-hidden="true">
						<svg className="community-arc-svg" viewBox="0 0 920 150" preserveAspectRatio="none">
							<defs>
								<linearGradient id="communityArcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
									<stop offset="0%" stopColor="#07124a" />
									<stop offset="42%" stopColor="#123d9f" />
									<stop offset="78%" stopColor="#1c7fd8" />
									<stop offset="100%" stopColor="#3ff4ef" />
								</linearGradient>
								<filter id="communityArcGlow" x="-20%" y="-20%" width="140%" height="160%">
									<feGaussianBlur stdDeviation="3.2" result="blur" />
									<feMerge>
										<feMergeNode in="blur" />
										<feMergeNode in="SourceGraphic" />
									</feMerge>
								</filter>
							</defs>
							<path className="community-arc-path-shadow" d="M70 120 C 260 24, 660 24, 850 120" />
							<path className="community-arc-path" d="M70 120 C 260 24, 660 24, 850 120" />
						</svg>
					</div>
					<h1>Discover All Communities</h1>
					<p>Browse servers, connect with developers, and find your next team.</p>
				</section>

				<section className="community-servers-panel" aria-label="Community servers panel">
					<div className="community-panel-head">
						<div className="community-filter-row" aria-label="Language filters placeholder">
							{filterOptions.map((filter) => (
								<button
									key={filter}
									type="button"
									onClick={() => setActiveFilter((current) => (current === filter ? "All" : filter))}
									aria-pressed={activeFilter === filter}
									className={`community-filter-chip ${filterAccentClass[filter]}${
										activeFilter === filter ? " is-active" : ""
									}`}
								>
									{filter}
								</button>
							))}
						</div>
					</div>
				<div className="community-panel-search">
					<div className="searchContainer">
						<input
							type="text"
							placeholder="Search a community..."
							value={zoekterm}
							onChange={(e) => setZoekterm(e.target.value)}
							className="searchBar"
						/>
					</div>
				</div>
					<div className="community-thumb-grid">
						{visibleServers.map((server) => (
							<article key={server.name} className="community-thumb-card">
								<div className="community-thumb-top">
									<div className="community-thumb-icon" aria-hidden="true" />
									<span>{server.members} members</span>
								</div>
								<h3>{server.name}</h3>
								<div className="community-thumb-tags">
									{server.stack.map((tag) => (
										<span key={`${server.name}-${tag}`}>{tag}</span>
									))}
								</div>
								<div className={`community-thumb-accent community-thumb-accent-${server.accent}`} aria-hidden="true" />
							</article>
						))}
					</div>

					<div className="community-end-note" aria-label="End of list message">
						<p>Oops looks like you've reached the end - maybe create your own server.</p>
						<p className="community-end-note-sub">
							Also check out <Link to="/events" className="community-end-note-link">events</Link> and discover what is next.
						</p>
					</div>
				</section>

			</main>

			<Footer />
		</div>
	);
}
