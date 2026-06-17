import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
    selector: 'app-tech',
    standalone: true,
    imports: [RevealDirective],
    template: `
    <section id="stack">
      <div class="stack-bg-text">STACK</div>
      <div class="section-wrap" style="position:relative;z-index:1">
        <div class="stack-head" appReveal>
          <div>
            <div class="s-tag">Our Toolkit</div>
            <h2>Battle-tested<br>technology</h2>
          </div>
          <p class="stack-sub">No trend-chasing. We build on a focused, proven stack we know cold — so your product is fast to ship, easy to maintain, and ready to scale.</p>
        </div>

        <div class="stack-grid">
          @for (group of groups; track group.title; let i = $index) {
            <div class="stack-card" [class]="group.cls" appReveal [delay]="(i * 0.12) + 's'">
              <div class="sc-glow"></div>
              <div class="sc-head">
                <span class="sc-dot"></span>
                <span class="sc-title">{{ group.title }}</span>
              </div>
              <p class="sc-desc">{{ group.desc }}</p>
              <div class="sc-chips">
                @for (tech of group.tech; track tech) {
                  <span class="sc-chip">{{ tech }}</span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
    styles: [`
    :host { display: block; }
    #stack { padding: 100px 0 180px; position: relative; overflow: hidden; }
    .stack-bg-text {
      position: absolute; font-family: 'Bebas Neue', sans-serif; font-size: 24vw;
      color: rgba(242,237,228,.015); white-space: nowrap; top: 50%; left: 50%;
      transform: translate(-50%, -50%); pointer-events: none; letter-spacing: 16px;
    }
    .stack-head {
      display: flex; justify-content: space-between; align-items: flex-end;
      gap: 60px; margin-bottom: 60px;
    }
    .stack-head h2 { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3.5rem, 6vw, 7rem); line-height: .88; letter-spacing: 2px; }
    .stack-sub { max-width: 420px; font-size: 1rem; line-height: 1.9; color: rgba(242,237,228,.45); }

    .stack-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .stack-card {
      position: relative; overflow: hidden;
      background: rgba(13,13,26,.6);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255,255,255,.05);
      border-radius: var(--radius-lg);
      padding: 44px 36px 40px;
      transition: transform .5s var(--ease-out-expo), box-shadow .5s, border-color .5s;
    }
    .stack-card:hover { transform: translateY(-8px); }
    .sc-frontend:hover { box-shadow: 0 20px 60px rgba(255,61,26,.12); border-color: rgba(255,61,26,.25); }
    .sc-backend:hover { box-shadow: 0 20px 60px rgba(0,255,194,.1); border-color: rgba(0,255,194,.22); }
    .sc-cloud:hover { box-shadow: 0 20px 60px rgba(212,168,67,.12); border-color: rgba(212,168,67,.25); }

    .sc-glow {
      position: absolute; top: -2px; left: 0; right: 0; height: 3px; opacity: 0;
      transition: opacity .4s; border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    }
    .sc-frontend .sc-glow { background: linear-gradient(90deg, var(--s), transparent 80%); }
    .sc-backend .sc-glow { background: linear-gradient(90deg, var(--r), transparent 80%); }
    .sc-cloud .sc-glow { background: linear-gradient(90deg, var(--c), transparent 80%); }
    .stack-card:hover .sc-glow { opacity: 1; }

    .sc-head { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
    .sc-dot { width: 9px; height: 9px; border-radius: 50%; }
    .sc-frontend .sc-dot { background: var(--s); box-shadow: 0 0 12px var(--s); }
    .sc-backend .sc-dot { background: var(--r); box-shadow: 0 0 12px var(--r); }
    .sc-cloud .sc-dot { background: var(--c); box-shadow: 0 0 12px var(--c); }
    .sc-title {
      font-family: 'JetBrains Mono', monospace; font-size: .68rem;
      letter-spacing: 4px; text-transform: uppercase; color: var(--white);
    }
    .sc-desc { font-size: .9rem; line-height: 1.8; color: rgba(242,237,228,.45); margin-bottom: 28px; }
    .sc-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .sc-chip {
      font-family: 'JetBrains Mono', monospace; font-size: .55rem; letter-spacing: 2px;
      padding: 7px 12px; background: rgba(242,237,228,.03);
      border: 1px solid rgba(242,237,228,.08); color: rgba(242,237,228,.55);
      text-transform: uppercase; border-radius: 4px; transition: all .3s;
    }
    .sc-frontend .sc-chip:hover { border-color: var(--s); color: var(--s); }
    .sc-backend .sc-chip:hover { border-color: var(--r); color: var(--r); }
    .sc-cloud .sc-chip:hover { border-color: var(--c); color: var(--c); }

    @media (max-width: 900px) {
      .stack-head { flex-direction: column; align-items: flex-start; gap: 24px; }
      .stack-grid { grid-template-columns: 1fr; }
    }
  `],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechComponent {
    groups = [
        {
            title: 'Frontend',
            cls: 'sc-frontend',
            desc: 'Fast, accessible interfaces with motion built in — engineered for performance and polish.',
            tech: ['React', 'Next.js', 'Angular', 'Vue', 'TypeScript', 'Tailwind', 'GSAP', 'Three.js'],
        },
        {
            title: 'Backend',
            cls: 'sc-backend',
            desc: 'Resilient services and clean data layers that scale gracefully and never lose your data.',
            tech: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST'],
        },
        {
            title: 'Cloud & DevOps',
            cls: 'sc-cloud',
            desc: 'Automated pipelines and infrastructure that ships continuously and stays online under load.',
            tech: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'Vercel', 'Cloudflare', 'Monitoring'],
        },
    ];
}
