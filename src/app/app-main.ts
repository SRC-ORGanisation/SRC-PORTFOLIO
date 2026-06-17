import { Component } from '@angular/core';
import { CursorComponent } from './components/cursor/cursor.component';
import { ParticleCanvasComponent } from './components/particle-canvas/particle-canvas.component';
import { NavComponent } from './components/nav/nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { MarqueeComponent } from './components/marquee/marquee.component';
import { StoryComponent } from './components/story/story.component';
import { TeamComponent } from './components/team/team.component';
import { WorkComponent } from './components/work/work.component';
import { ServicesComponent } from './components/services/services.component';
import { TechComponent } from './components/tech/tech.component';
import { ProcessComponent } from './components/process/process.component';
import { TestimonialComponent } from './components/testimonial/testimonial.component';
import { CtaComponent } from './components/cta/cta.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    ParticleCanvasComponent,
    NavComponent,
    HeroComponent,
    MarqueeComponent,
    StoryComponent,
    TeamComponent,
    WorkComponent,
    ServicesComponent,
    TechComponent,
    ProcessComponent,
    TestimonialComponent,
    CtaComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <app-particle-canvas />
    <app-nav />
    <app-hero />
    <app-marquee />
    <app-story />
    <app-team />
    <app-work />
    <app-services />
    <app-tech />
    <app-process />
    <app-testimonial />
    <app-cta />
    <app-contact />
    <app-footer />
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
    }
  `],
})
export class AppMain { }
