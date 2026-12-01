<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

<!-- PROJECT:BEGIN -->
> [!IMPORTANT]
> In the product gallery, each shot may declare its own aspect ratio
> (`Shot.ratio`) and the frame animates to it. Images that do not match the
> default ratio must be shown complete this way — never cropped by
> `object-cover` and never letterboxed with `object-contain` over a solid
> backdrop, because both clip content or leave a visible seam.
>
> In drag-scrollable thumbnail strips, never call `setPointerCapture` on
> pointer-down: it retargets the following click to the strip, so the thumbnail
> buttons never fire. Start the capture only once the pointer has actually moved
> past a small threshold, so a plain press-and-release still selects.
<!-- PROJECT:END -->

- Mobile product gallery navigation uses a native scroll-snap track with a next-slide preview; calculate selection from slide offsets so spacing cannot desynchronize the active image. Temporarily suspend snapping during touch scrolling and animate the final alignment after release to avoid an abrupt native snap.
- Black Friday uses separate desktop and mobile galleries keyed by the selected kit, sharing a shot list with the selected kit first and common images afterward; this resets selection on kit changes without altering the skin page.

- Each product landing is its own route wrapped in `LandingLayout`; use the shared hero, product-specific media and ingredient variant to preserve the design without changing sibling pages. Configured offers use `useCart`; pages awaiting commercial terms use an explicit contact panel and mobile action instead of fabricated prices or another product's checkout.

- The root viewport meta keeps `viewport-fit=cover` and the sticky mobile buy bar has no bottom safe-area padding, so the bar reaches the physical bottom of the screen instead of leaving an empty band; the yellow top strip carries the matching top safe-area padding because with cover the document extends under the status bar.
- BeforeAfterSection accepts page-specific cases via `extraCases` (array, shown before the shared defaults) with optional full photos in equal square halves, an after label and product overlay position; keep default cases unchanged for other pages.
- Black Friday sets a route-scoped browser theme color and applies its canvas token to html/body via :has; Safari safe areas and overscroll must match the landing without changing other pages or native zoom.
- /home is the store-style home listing every product; each product card links to its own pain-point landing page (NutraHelp → /pele) so new product pages plug in by adding a route and a link.
- Kits that carry their own commercial order, photos and pricing comparison (currently /pata and /boca) are keyed by the prefix list in `src/lib/product.ts`; register a new kit page there instead of adding per-page `startsWith` checks, so ordering, the single-pot comparison and the offer-card photos stay consistent.
