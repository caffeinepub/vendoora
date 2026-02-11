# Specification

## Summary
**Goal:** Refresh the landing page with a Pinterest-style mesh + chrome-glass Gen‑Z visual identity, upgrade the service grid interactions, and introduce a dark-mode Vendor Mode “Command Center” dashboard.

**Planned changes:**
- Update the landing header branding to remove the logo icon image and render only the “VENDOORA” text wordmark (Clash Display, ultra-bold) with a Deep Royal Blue → Electric Purple gradient; keep the small Account/Login icon adjacent.
- Make the header taller and apply a premium glassmorphic frosted-glass style with subtle chrome/silver blur while keeping the location picker, search pill, and Vendor Mode toggle responsive and usable.
- Add a neon glow active state to the Vendor Mode toggle (accessible and clearly on/off).
- Change the landing page base background to Soft Cream (#FCFBF7) (or light lavender-grey) and add 2–4 subtle blurred mesh-gradient blobs in corners/edges (soft pink/peach/teal).
- Apply accent palette updates across the UI: Electric Cobalt for primary action buttons, Sunset Orange for New/Used badges, Soft Mint for Verified indicators, and Holographic Silver for hover highlights/borders.
- Update the hero headline copy to exactly “Plan Your Events, Pocket-Friendly Prices.” with split typography (bold sans/heading for “Plan Your Events” and italic serif for “Pocket-Friendly Prices”); keep sub-text exactly “Find trusted vendors and quality products for your perfect event.”
- Refactor the service category bento grid into a symmetrical 4x3 (12-tile) layout with 32px corner radius, subtle holographic/iridescent gradient borders, and consistent tiny pill-shaped glassmorphic buttons per tile.
- Add hover micro-interactions to service category icons (subtle 3D glass tilt/float) while continuing to use the existing 12 category icon image assets.
- Restyle the stacked bottom-right FABs: WhatsApp FAB with neon-green icon + pulsing shadow, and a smaller holographic-silver Budget Calculator FAB above it (calculator still opens the existing modal).
- Implement a new Vendor Mode “Command Center” dashboard UI (dark-mode) and update the Vendor Mode flow so toggling Vendor Mode opens this dashboard instead of the current vendor onboarding form.
- Add Command Center top controls: “Back to User Mode” glassmorphic arrow button (top-left) and an “Accepting Bookings” toggle (top-right) with Neon Mint glow when active.
- Add a top-row bento analytics section with: “Monthly Earnings” card (simple holographic line graph), “Active Inquiries” card (count + pulsing badge), and a rating card with conditional “Top Rated” badge when rating > 4.5.
- Add an “Inventory Feed” section with high-fidelity inventory cards and a real-time Hourly/Daily rate slider (UI-only, local state/mock data).
- Add “Vibe Reels” UI-only experiences: a user-side story-tray section for 15s vertical reels (placeholder thumbnails) and a Vendor Command Center “Vibe Reels Manager” to add/manage reel items (no real upload/storage).
- Add a “Secondary Market Seller Suite” with a used gear listing portal UI, condition dropdown (Mint, Excellent, Good, Fair), and a deterministic local heuristic that displays an “AI-suggested price”.
- Add an “Order & Logistics Tracking” section with a vertical timeline (mock events), a countdown that turns red within 2 hours of the next event, and an OTP verification input to confirm “Service Completion” (UI-only).

**User-visible outcome:** The landing page looks and feels more premium (glassmorphism, mesh gradients, updated hero and grid), interactions and accents are refreshed, and switching to Vendor Mode opens a new dark-mode Command Center dashboard with analytics, inventory, reels management, seller suite, and logistics tracking UI (all using mock/local state where applicable).
