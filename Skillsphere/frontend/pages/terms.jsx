import { NavLink, useNavigate, useParams } from "react-router-dom";
import "./terms.css";

const termsContent = {
	default: {
		title: "Platform Terms",
		subtitle: "Core rules for using Devspace",
		intro:
			"These terms explain how Devspace works, what you can expect from us, and what we expect from every member.",
		sections: [
			{
				id: "eligibility",
				heading: "Eligibility",
				body:
					"You must be at least 13 years old and legally allowed to use online communication services in your region.",
				bullets: [
					"Keep your account details accurate and up to date.",
					"You are responsible for activity on your account.",
					"One person may not impersonate another profile.",
				],
			},
			{
				id: "acceptable-use",
				heading: "Acceptable Use",
				body:
					"Devspace is built for developers to connect, learn, and collaborate. Abuse, spam, harassment, and illegal activity are not allowed.",
				bullets: [
					"No malicious links, phishing, or malware.",
					"No hate speech, threats, or targeted harassment.",
					"No automated scraping without written permission.",
				],
			},
			{
				id: "data-and-privacy-consent",
				heading: "Data and Privacy Consent",
				body:
					"By creating an account or using Devspace, you agree that we may process your data to provide core features, improve reliability, and keep the platform secure.",
				bullets: [
					"We process account, usage, and technical data needed to operate the service.",
					"We apply retention and access controls based on legal and security requirements.",
					"You can manage privacy settings and submit data requests through support.",
				],
			},
			{
				id: "enforcement",
				heading: "Moderation and Enforcement",
				body:
					"We may remove content, restrict features, or suspend accounts that violate these terms.",
				bullets: [
					"Severe violations may result in immediate termination.",
					"Repeated violations may cause permanent account loss.",
					"Appeals can be submitted through support.",
				],
			},
		],
	},
	pages: {
		title: "Pages Terms",
		subtitle: "Rules for public pages and profile content",
		intro:
			"Pages include public profiles, server landing pages, and showcased project spaces within Devspace.",
		sections: [
			{
				id: "page-content",
				heading: "Allowed Page Content",
				body:
					"Page content must be accurate, relevant, and respectful. Misleading or harmful content is prohibited.",
				bullets: [
					"Do not impersonate individuals, teams, or brands.",
					"Do not publish malicious download links.",
					"Keep page metadata and tags truthful.",
				],
			},
			{
				id: "ownership",
				heading: "Ownership and Responsibility",
				body:
					"Page owners are responsible for all published media, links, and community interactions on their page.",
				bullets: [
					"Report unauthorized page access immediately.",
					"Use moderation tools for community safety.",
					"Repeated violations may lead to page removal.",
				],
			},
		],
	},
	search: {
		title: "Search and Discovery Terms",
		subtitle: "How profile and server discovery works",
		intro:
			"Discovery tools help members find relevant servers, developers, and communities. Use these tools responsibly.",
		sections: [
			{
				id: "ranking",
				heading: "Ranking and Visibility",
				body:
					"Search order may depend on relevance, activity, profile completeness, trust signals, and subscription benefits.",
				bullets: [
					"We do not guarantee permanent top placement.",
					"Ranking logic may evolve to improve quality.",
					"Manipulation attempts may reduce visibility.",
				],
			},
			{
				id: "filters",
				heading: "Filters and Accuracy",
				body:
					"Filter results are best-effort and may not be perfect at all times.",
				bullets: [
					"Use accurate tags to improve discoverability.",
					"Misleading tags may lead to moderation action.",
					"Sensitive category filtering may vary by region.",
				],
			},
		],
	},
	privacy: {
		title: "Privacy Terms",
		subtitle: "Data handling and user controls",
		intro:
			"We collect only the data needed to deliver and improve Devspace, protect accounts, and operate core features.",
		sections: [
			{
				id: "privacy-consent",
				heading: "What You Agree To",
				body:
					"When using Devspace, you agree to the processing of personal data as described in these terms and related policies.",
				bullets: [
					"Use of service implies consent to essential data processing for account, safety, and delivery.",
					"You agree to receive necessary service notifications about security, legal updates, and account events.",
					"You can withdraw from optional communications in your settings at any time.",
				],
			},
			{
				id: "data-use",
				heading: "What Data We Use",
				body:
					"This may include account details, usage logs, server interactions, and device metadata.",
				bullets: [
					"Private messages are protected by strict access controls.",
					"We use security monitoring to prevent abuse.",
					"Some analytics are aggregated and anonymized.",
				],
			},
			{
				id: "user-controls",
				heading: "Your Controls",
				body:
					"You can update profile information, manage visibility settings, and request account data actions where applicable.",
				bullets: [
					"Profile visibility can be changed in settings.",
					"You may request account deletion through support.",
					"Retention windows may apply for legal compliance.",
				],
			},
		],
	},
	subscription: {
		title: "Subscription Overview",
		subtitle: "Billing and plan lifecycle",
		intro:
			"Subscriptions unlock premium features and are billed monthly unless stated otherwise.",
		sections: [
			{
				id: "billing",
				heading: "Billing",
				body:
					"Charges occur at the start of each billing cycle and renew automatically until canceled.",
				bullets: [
					"Taxes may apply depending on your location.",
					"Failed payments can downgrade your plan.",
					"Pricing may change with prior notice.",
				],
			},
			{
				id: "cancelation",
				heading: "Cancelation",
				body:
					"You can cancel anytime. Access remains active until the end of the paid cycle.",
				bullets: [
					"Partial refunds are generally not automatic.",
					"Fraud and chargeback abuse may lock the account.",
					"Plan-specific terms may override defaults.",
				],
			},
		],
	},
	basic: {
		title: "Basic Plan Terms",
		subtitle: "Included features and limitations",
		intro:
			"The Basic plan is free and intended for individual developers getting started on Devspace.",
		sections: [
			{
				id: "features",
				heading: "Included Features",
				body: "Basic members can access core social and discovery features.",
				bullets: [
					"Personal username and profile accent color.",
					"Public servers, direct messages, and text channels.",
					"Up to 75 friends and basic search filters.",
				],
			},
			{
				id: "limits",
				heading: "Plan Limits",
				body: "Some premium features are restricted to paid plans.",
				bullets: [
					"No advanced profile presets.",
					"No premium visibility boost.",
					"File upload limits are lower than Pro and Ultra.",
				],
			},
		],
	},
	pro: {
		title: "Pro Plan Terms",
		subtitle: "Enhanced networking and creator tools",
		intro:
			"The Pro plan adds advanced communication, profile customization, and better discoverability.",
		sections: [
			{
				id: "features",
				heading: "Included Features",
				body: "Pro includes everything in Basic plus advanced capabilities.",
				bullets: [
					"Voice calls, private group chats, and larger file uploads.",
					"Three custom profile presets and profile banner options.",
					"Advanced Discover filters and improved profile visibility.",
					"Up to five custom themes and color palettes.",
				],
			},
			{
				id: "fair-use",
				heading: "Fair Use Policy",
				body: "Pro features must be used for normal member activity.",
				bullets: [
					"Automated bulk messaging is not allowed.",
					"Artificial engagement inflation is prohibited.",
					"Abuse of visibility systems can trigger feature suspension.",
				],
			},
		],
	},
	ultra: {
		title: "Ultra Plan Terms",
		subtitle: "Full platform power for teams and creators",
		intro:
			"Ultra is designed for users who need deep customization, community controls, and premium growth tools.",
		sections: [
			{
				id: "features",
				heading: "Included Features",
				body: "Ultra includes everything in Pro and unlocks full premium functionality.",
				bullets: [
					"Private server creation with advanced moderation controls.",
					"Voice and video calls with screen sharing.",
					"Custom role presets, permissions, and analytics insights.",
					"Unlimited friends, profile variants, and early beta access.",
					"Priority access to AI-powered tooling releases.",
				],
			},
			{
				id: "service-level",
				heading: "Service Level Notes",
				body: "Ultra members receive highest support priority, but uptime is still best-effort unless separately contracted.",
				bullets: [
					"Maintenance windows may affect premium features.",
					"Emergency actions may temporarily restrict access.",
					"Enterprise guarantees require a separate agreement.",
				],
			},
		],
	},
};

const consentHighlights = [
	"By using Devspace, you agree to our processing of account, usage, and technical data required to run the platform.",
	"You agree that moderation and security systems may review activity signals to protect users, prevent abuse, and enforce policy.",
	"You can review and manage privacy controls in settings and request data access or deletion where legally applicable.",
];

const sidebarGroups = [
	{
		heading: "General",
		links: [
			{ label: "Platform Terms", to: "/terms" },
			{ label: "Pages Terms", to: "/terms/pages" },
			{ label: "Search & Discovery", to: "/terms/search" },
			{ label: "Subscription Overview", to: "/terms/subscription" },
			{ label: "Privacy Terms", to: "/terms/privacy" },
		],
	},
	{
		heading: "Subscription Plans",
		links: [
			{ label: "Basic", to: "/terms/basic" },
			{ label: "Pro", to: "/terms/pro" },
			{ label: "Ultra", to: "/terms/ultra" },
		],
	},
];

export default function TermsPage() {
	const { section } = useParams();
	const navigate = useNavigate();
	const page = termsContent[section] || termsContent.default;

	const handleBack = () => {
		if (window.history.length > 1) {
			navigate(-1);
			return;
		}

		navigate("/");
	};

	return (
		<div className="terms-shell">
			<div className="terms-bg" aria-hidden="true" />
			<div className="terms-glow terms-glow-one" aria-hidden="true" />
			<div className="terms-glow terms-glow-two" aria-hidden="true" />

			<div className="terms-layout">
				<aside className="terms-sidebar" aria-label="Terms navigation">
					<div className="terms-brand-block">
						<h2>Devspace Terms</h2>
						<p>Find policy pages, plan terms, and legal details.</p>
						<button type="button" className="terms-back-link" onClick={handleBack}>Back to previous page</button>
					</div>

					{sidebarGroups.map((group) => (
						<div key={group.heading} className="terms-nav-group">
							<h3>{group.heading}</h3>
							<ul>
								{group.links.map((item) => (
									<li key={item.to}>
										<NavLink
											to={item.to}
											end={item.to === "/terms"}
											className={({ isActive }) =>
												isActive ? "terms-nav-link is-active" : "terms-nav-link"
											}
										>
											{item.label}
										</NavLink>
									</li>
								))}
							</ul>
						</div>
					))}

					<div className="terms-nav-group terms-on-page">
						<h3>On this page</h3>
						<ul>
							{page.sections.map((sectionItem) => (
								<li key={sectionItem.id}>
									<a href={`#${sectionItem.id}`} className="terms-nav-link">
										{sectionItem.heading}
									</a>
								</li>
							))}
						</ul>
					</div>
				</aside>

				<main className="terms-content" aria-label="Terms content">
					<header className="terms-header">
						<p className="terms-eyebrow">Legal documentation</p>
						<h1>{page.title}</h1>
						<p>{page.subtitle}</p>
						<div className="terms-intro-card">{page.intro}</div>
						<div className="terms-consent-box">
							<h2>Your Data & Privacy Agreement</h2>
							<ul>
								{consentHighlights.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ul>
						</div>
					</header>

					<section className="terms-sections">
						{page.sections.map((sectionItem) => (
							<article key={sectionItem.id} id={sectionItem.id} className="terms-card">
								<h2>{sectionItem.heading}</h2>
								<p>{sectionItem.body}</p>
								<ul>
									{sectionItem.bullets.map((bullet) => (
										<li key={bullet}>{bullet}</li>
									))}
								</ul>
							</article>
						))}
					</section>
				</main>
			</div>
		</div>
	);
}
