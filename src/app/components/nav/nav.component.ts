import { Component, HostListener, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { SmoothAnchorDirective } from '../../directives/smooth-anchor.directive';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [MagneticDirective, SmoothAnchorDirective],
  template: `
    <nav id="nav" [class.scrolled]="isScrolled" [class.nav-hidden]="isHidden">
      <div class="nav-logo" (mouseenter)="scrambleLogo()">
        <span class="logo-s">S</span><span class="logo-dot">·</span><span class="logo-r">R</span><span class="logo-dot">·</span><span class="logo-c">C</span>
      </div>
      <ul class="nav-links">
        <li><a href="#pillars">Pillars</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="#contact" class="nav-btn" appMagnetic><span>Let's Build</span></a>
      <button class="nav-burger" [class.open]="menuOpen" (click)="toggleMenu()" aria-label="Toggle menu" [attr.aria-expanded]="menuOpen">
        <span></span><span></span><span></span>
      </button>
    </nav>

    <div class="mobile-menu" [class.open]="menuOpen">
      <a href="#pillars" (click)="closeMenu()">Pillars</a>
      <a href="#work" (click)="closeMenu()">Work</a>
      <a href="#services" (click)="closeMenu()">Services</a>
      <a href="#contact" (click)="closeMenu()">Contact</a>
      <a href="#contact" (click)="closeMenu()" class="mm-cta">Let's Build</a>
    </div>
    <div class="mobile-scrim" [class.open]="menuOpen" (click)="closeMenu()"></div>
  `,
  styles: [`
    nav {
      position: fixed;
      top: 16px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 500;
      padding: 12px 24px 12px 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: clamp(300px, 90vw, 800px);
      transition: all .5s cubic-bezier(.16,1,.3,1);
      border-radius: 100px;
      background: rgba(3, 3, 10, .4);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(255, 255, 255, .05);
      box-shadow: 0 20px 40px rgba(0, 0, 0, .4);
    }
    nav.scrolled {
      background: rgba(3, 3, 10, .75);
      border: 1px solid rgba(255, 255, 255, .1);
      box-shadow: 0 15px 50px rgba(0, 0, 0, .6);
      padding: 10px 20px 10px 28px;
    }
    nav.nav-hidden {
      transform: translateX(-50%) translateY(-120%);
    }
    .nav-logo {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.8rem;
      letter-spacing: 4px;
      cursor: default;
      display: flex;
      align-items: baseline;
    }
    .logo-s { color: var(--s); text-shadow: 0 0 20px rgba(255,61,26,.3); }
    .logo-r { color: var(--r); text-shadow: 0 0 20px rgba(0,255,194,.3); }
    .logo-c { color: var(--c); text-shadow: 0 0 20px rgba(212,168,67,.3); }
    .logo-dot { color: rgba(242,237,228,.2); font-size: 1.4rem; margin: 0 2px; }
    .nav-links {
      display: flex;
      gap: 32px;
      list-style: none;
    }
    .nav-links a {
      font-family: 'JetBrains Mono', monospace;
      font-size: .62rem;
      color: rgba(242, 237, 228, .4);
      text-decoration: none;
      letter-spacing: 3px;
      text-transform: uppercase;
      transition: color .3s;
      position: relative;
      padding-bottom: 4px;
    }
    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      right: 50%;
      height: 1px;
      background: var(--gold);
      transition: left .3s cubic-bezier(.16,1,.3,1), right .3s cubic-bezier(.16,1,.3,1);
    }
    .nav-links a:hover { color: var(--gold); }
    .nav-links a:hover::after { left: 0; right: 0; }
    .nav-btn {
      font-family: 'JetBrains Mono', monospace;
      font-size: .6rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 12px 28px;
      background: rgba(255,255,255,.05);
      border: 1px solid rgba(255,255,255,.1);
      color: var(--white);
      text-decoration: none;
      transition: all .4s cubic-bezier(.16,1,.3,1);
      position: relative;
      overflow: hidden;
      border-radius: 100px;
    }
    .nav-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, var(--gold), var(--ember));
      opacity: 0;
      transition: opacity .4s cubic-bezier(.16,1,.3,1);
      border-radius: 100px;
      z-index: 0;
    }
    .nav-btn:hover::before { opacity: 1; }
    .nav-btn:hover {
      border-color: rgba(255,255,255,0);
      box-shadow: 0 0 30px rgba(255,61,26,.3);
    }
    .nav-btn span { position: relative; z-index: 1; }

    /* Hamburger button — hidden on desktop */
    .nav-burger {
      display: none;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
      width: 42px;
      height: 42px;
      padding: 0;
      background: rgba(255,255,255,.04);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 10px;
      cursor: pointer;
    }
    .nav-burger span {
      display: block;
      width: 18px;
      height: 2px;
      margin: 0 auto;
      background: var(--white);
      border-radius: 2px;
      transition: transform .3s var(--ease-out-expo), opacity .3s var(--ease-out-expo);
    }
    .nav-burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .nav-burger.open span:nth-child(2) { opacity: 0; }
    .nav-burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

    /* Mobile dropdown menu */
    .mobile-menu {
      display: none;
      position: fixed;
      top: 78px;
      left: 12px;
      right: 12px;
      z-index: 499;
      flex-direction: column;
      gap: 4px;
      padding: 14px;
      background: rgba(3,3,10,.92);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 18px;
      box-shadow: 0 20px 50px rgba(0,0,0,.6);
      opacity: 0;
      transform: translateY(-12px);
      pointer-events: none;
      transition: opacity .3s var(--ease-out-expo), transform .3s var(--ease-out-expo);
    }
    .mobile-menu.open { opacity: 1; transform: translateY(0); pointer-events: auto; }
    .mobile-menu a {
      font-family: 'JetBrains Mono', monospace;
      font-size: .72rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: rgba(242,237,228,.6);
      text-decoration: none;
      padding: 16px 18px;
      border-radius: 10px;
      transition: background .25s, color .25s;
    }
    .mobile-menu a:hover, .mobile-menu a:active { background: rgba(255,255,255,.05); color: var(--gold); }
    .mobile-menu .mm-cta {
      margin-top: 6px;
      text-align: center;
      color: var(--bg);
      background: var(--gold);
      font-weight: 700;
    }
    .mobile-menu .mm-cta:hover, .mobile-menu .mm-cta:active { color: var(--bg); background: var(--ember); }

    /* Scrim behind the open menu */
    .mobile-scrim {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 498;
      background: rgba(3,3,10,.5);
      backdrop-filter: blur(2px);
      opacity: 0;
      pointer-events: none;
      transition: opacity .3s;
    }
    .mobile-scrim.open { opacity: 1; pointer-events: auto; }

    @media (max-width: 900px) {
      nav {
        padding: 12px 12px 12px 24px;
        width: calc(100% - 24px);
        top: 8px;
      }
      .nav-links, .nav-btn { display: none; }
      .nav-burger { display: flex; }
      .mobile-menu { display: flex; }
      .mobile-scrim { display: block; }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavComponent {
  isScrolled = false;
  isHidden = false;
  menuOpen = false;
  logoText = 'SRC';

  private lastScrollY = 0;

  constructor(private cdr: ChangeDetectorRef) { }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollY = window.scrollY;
    this.isScrolled = scrollY > 80;

    // Hide on scroll down, show on scroll up — but never hide while the mobile menu is open
    if (!this.menuOpen && scrollY > this.lastScrollY && scrollY > 300) {
      this.isHidden = true;
    } else {
      this.isHidden = false;
    }
    this.lastScrollY = scrollY;
    this.cdr.markForCheck();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.cdr.markForCheck();
  }

  closeMenu(): void {
    if (!this.menuOpen) return;
    this.menuOpen = false;
    this.cdr.markForCheck();
  }

  scrambleLogo(): void {
    // Logo is now individual spans, scramble not needed for the new design
    // but we keep a subtle glow pulse effect
  }
}
