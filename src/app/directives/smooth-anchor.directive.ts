import { Directive, ElementRef, HostListener } from '@angular/core';

/**
 * Makes in-page anchor links (e.g. <a href="#work">) smooth-scroll to their
 * target reliably, instead of relying on native/router fragment handling
 * (which the Angular Router's scroll restoration suppresses in this app).
 * Auto-applies to any anchor whose href starts with "#".
 */
@Directive({
    // NOTE: Angular directive selectors only support exact attribute matching ([attr=val]),
    // not the CSS starts-with matcher ([attr^=val]) — so we match all anchors and filter below.
    selector: 'a[href]',
    standalone: true,
})
export class SmoothAnchorDirective {
    constructor(private el: ElementRef<HTMLAnchorElement>) {}

    @HostListener('click', ['$event'])
    onClick(event: MouseEvent): void {
        const href = this.el.nativeElement.getAttribute('href') || '';
        if (href.length < 2 || !href.startsWith('#')) return; // ignore "#" / non-fragment

        const target = document.getElementById(href.slice(1));
        if (!target) return; // let the browser handle it if no target exists

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Reflect the section in the URL without triggering a router scroll reset.
        history.replaceState(history.state, '', href);
    }
}
