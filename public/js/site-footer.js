/**
 * Shared site footer: copyright years that follow the calendar, and links to the
 * author's website and social profiles with inline SVG icons (no background).
 *
 * Glyph outlines are Font Awesome Free 6 (icons CC BY 4.0), extracted into a
 * 512-unit em box. Inlined so the footer needs no icon font or extra request.
 *
 * Markup in each page:
 *   <footer class="footer" data-site-footer>
 *     <p>&copy; <span data-copyright-years>2024</span> Tanach Reader by <a class="footer-author" …>Stefan</a> - …</p>
 *     <ul class="social-icons" data-social-icons aria-label="Social links"></ul>
 *   </footer>
 */

export const SITE_START_YEAR = 2024;

const ICONS = {
    website: { width: 512, d: 'M352 256c0 22.2-1.2 43.6-3.3 64l-185.3 0c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64l185.3 0c2.2 20.4 3.3 41.8 3.3 64zm28.8-64l123.1 0c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64l-123.1 0c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32l-116.7 0c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0l-176.6 0c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0L18.6 160C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192l123.1 0c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64L8.1 320C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6l176.6 0c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352l116.7 0zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6l116.7 0z' },
    x: { width: 512, d: 'M389 48H460H389H460L306 224L487 464H345L234 319L107 464H36L201 276L27 48H172L273 181L389 48ZM364 422H404H364H404L151 88H109L364 422Z' },
    github: { width: 496, d: 'M166 397Q165 401 161 401Q155 401 155 397Q156 394 160 394Q165 394 166 397ZM135 393Q134 396 139 398Q144 399 145 396Q146 392 141 391Q136 390 135 393ZM179 391Q174 392 174 396Q175 399 180 399Q185 397 185 394Q184 391 179 391ZM245 8Q138 10 70 78Q2 146 0 252Q1 337 47 401Q93 465 170 491Q188 492 187 479Q187 475 187 464Q187 441 187 418Q185 418 168 420Q150 421 130 416Q110 410 102 388Q102 386 94 372Q86 359 74 351Q72 350 66 343Q59 337 76 336Q77 335 90 340Q103 344 114 362Q132 389 153 389Q175 389 187 383Q191 359 203 349Q159 347 126 327Q93 308 91 238Q91 218 97 205Q102 192 114 180Q112 174 110 156Q108 138 117 112Q135 109 159 123Q184 136 186 139Q186 139 186 139Q216 130 249 130Q281 130 312 139Q312 138 325 130Q337 122 353 116Q369 109 381 112Q390 138 388 156Q386 174 383 180Q395 192 402 205Q409 218 409 238Q408 286 392 309Q375 331 349 339Q323 347 294 349Q310 360 311 395Q311 432 311 461Q311 474 311 479Q310 492 328 491Q404 465 450 401Q495 337 496 252Q495 182 462 127Q428 72 372 40Q315 9 245 8ZM97 353Q95 355 98 358Q101 361 103 359Q105 357 102 354Q100 351 97 353ZM86 345Q86 347 89 349Q92 350 93 348Q94 346 91 344Q88 343 86 345ZM119 380Q117 383 120 387Q124 390 127 388Q128 385 125 381Q121 378 119 380ZM107 366Q105 368 107 372Q110 375 113 374Q115 372 113 368Q110 364 107 366Z' },
    linkedin: { width: 448, d: 'M100 448H7H100H7V149H100ZM54 108Q31 107 16 92Q1 77 0 54Q1 23 27 7Q54 -7 81 7Q107 23 108 54Q107 77 92 92Q77 107 54 108ZM448 448H355H448H355V302Q357 275 349 250Q341 225 307 223Q272 224 261 247Q250 270 251 300V448H158V149H248V190H249Q258 171 280 157Q303 142 337 141Q405 143 428 182Q450 222 448 284V448Z' },
};

export const SOCIAL_LINKS = Object.freeze([
    { href: 'https://stefan.gift', label: 'Website: stefan.gift', icon: 'website' },
    { href: 'https://www.linkedin.com/in/stefan-raimon-baudoin/', label: 'LinkedIn', icon: 'linkedin' },
    { href: 'https://x.com/stefan_physics', label: 'X', icon: 'x' },
    { href: 'https://github.com/stefan123-physics', label: 'GitHub', icon: 'github' },
]);

const ICON_REM = 1.35;

/**
 * "2024" in the first year, "2024–2026" after that. Never earlier than the start year.
 */
export function copyrightYears(startYear = SITE_START_YEAR, now = new Date()) {
    const current = now.getFullYear();
    return current > startYear ? `${startYear}–${current}` : String(startYear);
}

/**
 * SVG markup for one icon.
 */
export function iconSvg(name) {
    const icon = ICONS[name];
    if (!icon) return '';
    const { width, d } = icon;
    const widthRem = ((ICON_REM * width) / 512).toFixed(3);
    return (
        `<svg viewBox="0 0 ${width} 512" style="height:${ICON_REM}rem;width:${widthRem}rem" ` +
        `class="social-svg social-${name}" aria-hidden="true" focusable="false">` +
        `<path d="${d}"/></svg>`
    );
}

/**
 * List items for every social link.
 */
export function socialIconsMarkup() {
    return SOCIAL_LINKS.map(
        ({ href, label, icon }) =>
            `<li><a href="${href}" class="icon" target="_blank" rel="noopener noreferrer" ` +
            `aria-label="${label}" title="${label}">${iconSvg(icon)}</a></li>`,
    ).join('');
}

/**
 * Fill every footer on the page.
 */
export function renderSiteFooters(doc = globalThis.document, now = new Date()) {
    if (!doc) return;
    const years = copyrightYears(SITE_START_YEAR, now);
    doc.querySelectorAll('[data-copyright-years]').forEach((el) => {
        el.textContent = years;
    });
    doc.querySelectorAll('[data-social-icons]').forEach((list) => {
        list.innerHTML = socialIconsMarkup();
    });
}

if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => renderSiteFooters());
    } else {
        renderSiteFooters();
    }
}
