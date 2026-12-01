# Changelog

## 1.4.1 – December 1, 2026

* improved: the engine's standalone stylesheet and script, for pages built without WordPress, now leave out the Elementor and WordPress rules and the Elementor editor code.

## 1.4.0 – November 27, 2026

* added: Recolor While Sticky and Recolor in Alternate Look can now swap a Global Color for another Global Color, so the header follows a light/dark palette switch.
* added: a header bar written outside Elementor can now take its padding and gap from the header values by adding the arts-header__bar_values class, including the sticky padding, with the change animated as in an Elementor header.

## 1.3.6 – November 24, 2026

* fixed: after an update, changes to the header's styles and markup now show on existing pages, because Elementor's caches are cleared once per update.

## 1.3.5 – November 20, 2026

* added: a theme can now turn the plugin off with the arts_header/enabled filter, so it no longer conflicts with a theme that ships its own header engine.
* fixed: the Dual Site Logo widget now shows the site title and tagline on sites that never saved the Customizer's display option, matching what the Customizer shows.

## 1.3.4 – November 10, 2026

* fixed: the site logo, secondary logo and favicon are no longer replaced by a broken image when Elementor's Site Settings holds an image from another site.

## 1.3.3 – November 4, 2026

* improved: the header now sticks and unsticks more smoothly on pages with many elements, especially on phones.
* fixed: in right-to-left languages, a secondary logo narrower than the primary one now lines up at the correct end.

## 1.3.2 – November 2, 2026

* fixed: speed and caching plugins such as LiteSpeed and WP Rocket no longer delay the script that reserves space for the header, so pages no longer jump after first paint.
* fixed: a header with a border no longer triggers a second height update right after the page loads.

## 1.3.1 – November 2, 2026

* improved: pages with many elements stay smoother when the header shrinks, grows or the window is resized, because the header now publishes only its settled heights instead of a constantly changing one.
* improved: the "Header Current Height" choice in the pin offset and Fluid Design System presets is now named "Header Height (Sticky)" and falls back to the non-sticky height until the header has stuck.

## 1.3.0 – October 29, 2026

* added: a new "Reveal & Hold Initial Look" option in a section's Header Zone settings keeps the header visible and in its starting look while it sits over that section, which suits pinned Horizontal Scroll sections.
* added: a new arts/header/held event and isHeld() getter report when the header is being held in its initial look.
* fixed: a section set to "It Reaches the Top" now activates at the header's own position, so the header no longer flashes its sticky look when it sits below the admin bar or has a Pin Top Offset.
* fixed: the secondary logo now saves correctly when it is chosen in the Customizer.
* fixed: a page transition that replaces the page and re-initializes the header no longer leaves it without a working header.
* fixed: a header that is only partly rendered no longer causes an error when it is refreshed.

## 1.2.0 – October 27, 2026

* added: a new "Header Look Over This" setting on any section switches the header to an alternate look, with its own logo version and recolored Global Colors, while the header sits over that section.
* added: a new arts/header/alt event and isAlt() getter report when the header is showing its alternate look.
* improved: sections inside Horizontal Scroll panels now switch the header as each panel passes beneath it.

## 1.1.0 – October 13, 2026

* added: the Header Zone settings can now be set per screen size, so a section can hide or lock the header on desktop and leave it alone on tablet and mobile.
* added: a new header clearance size is published for page content to clear dropdowns that hang out of a fixed-height header.
* fixed: the editor canvas no longer jumps while scrolling when the header shrinks on stick.
* fixed: the header's hidden, locked and sticky states can no longer get stuck after a page transition that keeps the header in place.
* fixed: pages swapped by an AJAX transition no longer let the leaving page's zones hide the incoming header.

## 1.0.3 – October 8, 2026

* added: a getInstance( element ) lookup on the global app, resolving the header instance that owns any element inside a managed header.
* fixed: a lock-over or hide-over zone change no longer drops a lock held through lockSticky(), and lockSticky( false ) no longer releases an active lock-over zone.
* fixed: header offsets and spacing set in viewport units now update correctly when the browser window is resized, particularly in Safari.
* fixed: the logo's hover fade no longer snaps instead of animating smoothly.

## 1.0.2 – September 23, 2026

* fixed: a hidden header now slides back into view when it holds keyboard focus, so tabbing never lands on an off-screen logo or menu link.
* fixed: "ResizeObserver loop completed with undelivered notifications" errors in the browser console when page spacing is bound to the header height.

## 1.0.1 – September 20, 2026

* improved: sticky and auto-hide header performance during page load and scrolling.
* improved: header reliability on AJAX-driven page transitions.

## 1.0.0 – August 28, 2026

Initial release.
