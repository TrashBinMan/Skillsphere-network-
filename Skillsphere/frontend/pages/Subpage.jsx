import { useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom'
import "./star_background.css";
import "./Subpage.css";
import mediumLogo from "../media/medium_logo.png";

export default function SpaceBackground() {
  const canvasRef = useRef(null);
  const squarclesRef = useRef(null);
  const plansHeroRef = useRef(null);
  const navigate = useNavigate()

  useEffect(() => {
    document.body.classList.add("subpage-no-scrollbar");
    document.documentElement.classList.add("subpage-no-scrollbar");

    return () => {
      document.body.classList.remove("subpage-no-scrollbar");
      document.documentElement.classList.remove("subpage-no-scrollbar");
    };
  }, []);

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
      ].map((s) => ({
        ...s,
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

    let t = 0;

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 1;

      for (const s of stars) {
        const breath = Math.sin(t * s.speed * 2 * Math.PI * 60 + s.offset);
        const alpha = s.baseAlpha + breath * s.breathAmt * 0.4;
        const r = s.baseR + breath * s.breathAmt * 0.5;

        ctx.beginPath();
        ctx.arc(s.x, s.y, Math.max(0.1, r), 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
        ctx.fill();
      }

      for (const s of brightStars) {
        const bx = s.rx * canvas.width;
        const by = s.ry * canvas.height;
        const breath = Math.sin(t * s.speed * 2 * Math.PI * 60 + s.offset);
        const alpha = 0.7 + breath * 0.28;
        const r = s.r + breath * 0.8;

        const grd = ctx.createRadialGradient(bx, by, 0, bx, by, r * 4);
        grd.addColorStop(0, s.color);
        grd.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.arc(bx, by, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.globalAlpha = alpha * 0.3;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bx, by, Math.max(0.5, r), 0, Math.PI * 2);
        ctx.fillStyle = s.color;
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

  useEffect(() => {
    const squarclesRow = squarclesRef.current;
    const plansHero = plansHeroRef.current;
    if (!squarclesRow) return undefined;

    const squarcles = squarclesRow.querySelectorAll(".squarcle");
    if (squarcles.length < 3) return undefined;

    const maxLift = 420;
    const middleSpeedBoost = 1.2;
    const middleTopOffset = 35;
    const hoverActivationProgress = 0.995;
    const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);
    const bobConfigs = [
      { amp: 4, speed: 2.0, phase: Math.random() * Math.PI * 2 },
      { amp: 6, speed: 2.3, phase: Math.random() * Math.PI * 2 },
      { amp: 5, speed: 1.8, phase: Math.random() * Math.PI * 2 },
    ];
    let currentProgress = 0;
    let targetProgress = 0;
    const freezeActive = [false, false, false];
    const frozenY = [0, 0, 0];
    const lastLiveY = [0, 0, 0];
    const popScale = [1, 1, 1];
    const targetPopScale = [1, 1, 1];
    let pointerX = -1;
    let pointerY = -1;
    let hoveredIndex = -1;
    let hoverSuppressedUntil = 0;
    let rafId;
    const startTime = performance.now();

    const clamp01 = (value) => Math.max(0, Math.min(1, value));

    const getPageProgress = () => {
      const docEl = document.documentElement;
      const body = document.body;
      const scrollTop = Math.max(window.scrollY || 0, docEl?.scrollTop || 0, body?.scrollTop || 0);
      const scrollHeight = Math.max(docEl?.scrollHeight || 0, body?.scrollHeight || 0);
      const scrollableHeight = scrollHeight - window.innerHeight;

      if (scrollableHeight > 1) {
        return clamp01(scrollTop / scrollableHeight);
      }

      return null;
    };

    const getLiftState = (progressValue, elapsedSeconds) => {
      const progress = clamp01(progressValue);
      const outerLift = easeOutCubic(progress) * maxLift;
      const boostedProgress = Math.min(1, progress * middleSpeedBoost);
      const middleOffset = middleTopOffset * progress;
      const middleLiftRaw = easeOutCubic(boostedProgress) * maxLift + middleOffset;
      const middleLift = Math.min(outerLift + middleTopOffset, middleLiftRaw);
      const topState = clamp01((progress - 0.93) / 0.07);
      const bob0 = Math.sin(elapsedSeconds * bobConfigs[0].speed + bobConfigs[0].phase) * bobConfigs[0].amp * topState;
      const bob1 = Math.sin(elapsedSeconds * bobConfigs[1].speed + bobConfigs[1].phase) * bobConfigs[1].amp * topState;
      const bob2 = Math.sin(elapsedSeconds * bobConfigs[2].speed + bobConfigs[2].phase) * bobConfigs[2].amp * topState;

      return {
        outerY: outerLift + bob0,
        middleY: middleLift + bob1,
        outerYRight: outerLift + bob2,
      };
    };

    const applyTransforms = (outerY, middleY, outerYRight, scale) => {
      const yValues = [outerY, middleY, outerYRight];

      for (let i = 0; i < squarcles.length; i += 1) {
        const y = freezeActive[i] ? frozenY[i] : yValues[i];
        squarcles[i].style.transform = `translateY(${-y}px) scale(${scale[i]})`;
      }
    };

    const applyHeroState = (progressValue) => {
      if (!plansHero) return;

      const fadeStart = 0.05;
      const fadeEnd = 0.28;
      const fadeProgress = clamp01((progressValue - fadeStart) / (fadeEnd - fadeStart));
      const opacity = 1 - fadeProgress;
      const blurAmount = fadeProgress * 10;
      const liftAmount = fadeProgress * 26;

      plansHero.style.opacity = `${opacity}`;
      plansHero.style.transform = `translate(-50%, ${liftAmount}px) scale(${1 - fadeProgress * 0.02})`;
      plansHero.style.filter = `blur(${blurAmount}px)`;
    };

    const updateSquarcleLift = () => {
      const pageProgress = getPageProgress();
      if (pageProgress !== null) {
        targetProgress = pageProgress;
        applyHeroState(pageProgress);
      }
    };

    const onWheel = (event) => {
      hoverSuppressedUntil = performance.now() + 220;

      if (hoveredIndex !== -1) {
        freezeActive[hoveredIndex] = false;
        targetPopScale[hoveredIndex] = 1;
        hoveredIndex = -1;
      }

      const pageProgress = getPageProgress();
      if (pageProgress === null) {
        targetProgress = clamp01(targetProgress + event.deltaY / 1800);
      }
    };

    const onMouseMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };

    const onMouseLeaveWindow = () => {
      pointerX = -1;
      pointerY = -1;
    };

    const loop = () => {
      updateSquarcleLift();
      currentProgress += (targetProgress - currentProgress) * 0.18;

      for (let i = 0; i < squarcles.length; i += 1) {
        popScale[i] += (targetPopScale[i] - popScale[i]) * 0.2;
      }

      const elapsed = (performance.now() - startTime) / 1000;
      const state = getLiftState(currentProgress, elapsed);
      applyHeroState(currentProgress);
      lastLiveY[0] = state.outerY;
      lastLiveY[1] = state.middleY;
      lastLiveY[2] = state.outerYRight;

      let nextHoveredIndex = -1;
      // Allow hover only when the page is actually back at the top.
      const hoverSuppressed = performance.now() < hoverSuppressedUntil;
      const hoverEnabled = targetProgress >= hoverActivationProgress && !hoverSuppressed;

      if (hoverEnabled && pointerX >= 0 && pointerY >= 0) {
        for (let i = 0; i < squarcles.length; i += 1) {
          const rect = squarcles[i].getBoundingClientRect();
          const isInside =
            pointerX >= rect.left &&
            pointerX <= rect.right &&
            pointerY >= rect.top &&
            pointerY <= rect.bottom;

          if (isInside) {
            nextHoveredIndex = i;
            break;
          }
        }
      }

      if (nextHoveredIndex !== hoveredIndex) {
        if (hoveredIndex !== -1) {
          freezeActive[hoveredIndex] = false;
          targetPopScale[hoveredIndex] = 1;
        }

        if (nextHoveredIndex !== -1) {
          freezeActive[nextHoveredIndex] = true;
          frozenY[nextHoveredIndex] = lastLiveY[nextHoveredIndex];
          targetPopScale[nextHoveredIndex] = 1.035;
        }

        hoveredIndex = nextHoveredIndex;
      }

      if (!hoverEnabled && hoveredIndex !== -1) {
        freezeActive[hoveredIndex] = false;
        targetPopScale[hoveredIndex] = 1;
        hoveredIndex = -1;
      }

      applyTransforms(state.outerY, state.middleY, state.outerYRight, popScale);

      rafId = requestAnimationFrame(loop);
    };

    updateSquarcleLift();
    rafId = requestAnimationFrame(loop);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeaveWindow);
    window.addEventListener("resize", updateSquarcleLift);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeaveWindow);
      window.removeEventListener("resize", updateSquarcleLift);
    };
  }, []);

  return (
    <>
      <div className="space-wrapper">
        <div className="space-bg" />

        <div className="space-nebula space-n1" />
        <div className="space-nebula space-n2" />
        <div className="space-nebula space-n3" />
        <div className="space-nebula space-n4" />

        <canvas ref={canvasRef} className="space-canvas" />

        <nav className="subpage-nav">
          <Link to="/" className="logo" aria-label="Go to home">
            <img src={mediumLogo} alt="Devspace logo" className="logo-img" />
          </Link>

          <ul>
            <li><a href="#">Discover</a></li>
            <li><Link to="/community">Community</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><a href="#">Blog</a></li>
          </ul>

          <button className="cta-btn" onClick={() => navigate('/signin')}>Sign in -&gt;</button>
        </nav>

        <header ref={plansHeroRef} className="plans-hero" aria-label="Pricing plans introduction">
          <h1>Choose your plan</h1>
          <p>Cancel anytime, no hidden fees</p>
        </header>

        <section ref={squarclesRef} className="squarcles-row" aria-label="Three centered squarcles">
          <div className="squarcle squarcle-basic">
            <h3 className="plan-title">Basic</h3>
            <p className="plan-subtitle">For developers who want to build their network at their own pace.</p>
            <ul className="plan-features">
              <li>Personal username and profile accent color</li>
              <li>Access to public servers and communities</li>
              <li>Direct messages and server text chats</li>
              <li>Add up to 75 friends</li>
              <li>Basic Discover filters</li>
            </ul>
            <div className="plan-footer">
              <p className="plan-terms">
                Plan terms apply. <Link to="/terms/basic">View Basic Terms</Link>
              </p>
              <button className="plan-price-btn">Free</button>
            </div>
          </div>

          <div className="squarcle squarcle-pro">
            <h3 className="plan-title">Pro</h3>
            <p className="plan-subtitle">For active builders who want more control, visibility, and growth tools.</p>
            <p className="plan-badge">Most popular</p>
            <ul className="plan-features">
              <li>Everything in Basic</li>
              <li>Voice calls and private group chats</li>
              <li>3 custom profile presets with banner</li>
              <li>Advanced Discover filters</li>
              <li>Up to 5 custom themes and color palettes</li>
              <li>Faster support and priority updates</li>
              <li>Higher profile visibility in Discover</li>
              <li>Upload larger files in chats</li>
            </ul>
            <div className="plan-footer">
              <p className="plan-terms">
                Plan terms apply. <Link to="/terms/pro">View Pro Terms</Link>
              </p>
              <button className="plan-price-btn">EUR 9.99 / month</button>
            </div>
          </div>

          <div className="squarcle squarcle-ultra">
            <h3 className="plan-title">Ultra</h3>
            <p className="plan-subtitle">For creators and teams who want the full premium experience.</p>
            <ul className="plan-features">
              <li>Everything in Pro</li>
              <li>Create private servers with moderation tools</li>
              <li>Voice and video calls with screen sharing</li>
              <li>Full custom themes: colors, type, and layout</li>
              <li>Unlimited friends and profile variants</li>
              <li>Early access to beta features</li>
              <li>Custom server roles and permission presets</li>
              <li>Advanced analytics for community growth</li>
              <li>Priority access to new AI-powered tools</li>
            </ul>
            <div className="plan-footer">
              <p className="plan-terms">
                Plan terms apply. <Link to="/terms/ultra">View Ultra Terms</Link>
              </p>
              <button className="plan-price-btn">EUR 19.99 / month</button>
            </div>
          </div>
        </section>
      </div>

      <div className="subpage-scroll-spacer" aria-hidden="true" />
    </>

  );
}