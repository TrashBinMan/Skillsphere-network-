- [ ] Update global CSS (or add a global stylesheet) to prevent horizontal scroll and set base responsive defaults.
- [ ] Update `Skillsphere/frontend/pages/navi_bar.css` so navbar is responsive at 1024px and 768px:
  - [ ] desktop unchanged
  - [ ] tablet uses fluid sizing/clamp
  - [ ] mobile stacks/collapses into vertical layout; ensure no absolute positioning causing overlap
- [ ] Update `events.css`, `signin.css`, `signup.css`, `footer.css` with 1024px + 768px media queries to avoid overflow.
- [ ] Update other existing page/component CSS files (e.g. `src/components/NaviBar.css`, `Subpage.css`, `star_background.css`) if they contain fixed widths/overflow.
- [ ] Run frontend build/lint to verify no syntax errors.

