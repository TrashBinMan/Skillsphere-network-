import "./star_background.css";

export default function Blogpage() {
	return (
		<div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 35% 60%, #0a0014 0%, #04081e 40%, #000308 100%)", color: "#fff", padding: "120px 32px" }}>
			<h1 style={{ margin: 0, fontSize: "clamp(3rem, 7vw, 5rem)" }}>Blog</h1>
			<p style={{ marginTop: "16px", fontSize: "1.1rem", color: "rgba(255,255,255,0.78)" }}>
				Blog page placeholder.
			</p>
		</div>
	);
}