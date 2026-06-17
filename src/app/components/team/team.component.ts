import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="pillars">
      <div class="team-bg-text">S · R · C</div>
      <div class="section-wrap">
        <div class="team-header" appReveal>
          <div class="s-tag" style="justify-content:center">What SRC Stands For</div>
          <h2>Three forces.<br>One <span>standard</span> of excellence.</h2>
        </div>
        <div class="team-cards">

          <!-- SPEED -->
          <div class="t-card tc-s" appReveal>
            <div class="t-bg-letter">S</div>
            <div class="t-card-glow tc-s-glow"></div>
            <div class="t-avatar" style="animation:glowPulse 3s ease-in-out infinite">
              <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="40" fill="rgba(255,61,26,0.12)"/>
                <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,61,26,0.3)" stroke-width="1"/>
                <path d="M45 16 L26 44 H38 L34 64 L55 35 H43 Z" fill="var(--s)" opacity="0.9"/>
                <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(255,61,26,0.15)" stroke-width="2" stroke-dasharray="4 6"/>
              </svg>
            </div>
            <div class="t-role">S — Velocity</div>
            <div class="t-name">Speed</div>
            <div class="t-quote">"Momentum is a feature."</div>
            <p class="t-desc">We ship in days, not quarters. Tight feedback loops, ruthless prioritization, and automation at every layer mean you see working software fast — and keep seeing it, sprint after sprint.</p>
            <div class="t-skills">
              <span class="t-sk">Rapid MVPs</span><span class="t-sk">Agile Sprints</span><span class="t-sk">CI/CD</span><span class="t-sk">Automation</span><span class="t-sk">Performance</span><span class="t-sk">Lighthouse 99+</span>
            </div>
            <div class="skill-bar-wrap">
              <div class="sb-row"><span class="sb-name">Time to MVP</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="96" style="background:var(--s)"></div></div><span class="sb-pct">96%</span></div>
              <div class="sb-row"><span class="sb-name">Deploy Freq.</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="94" style="background:var(--s)"></div></div><span class="sb-pct">94%</span></div>
              <div class="sb-row"><span class="sb-name">Page Speed</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="98" style="background:var(--s)"></div></div><span class="sb-pct">98%</span></div>
            </div>
          </div>

          <!-- RELIABILITY -->
          <div class="t-card tc-r" appReveal [delay]="'.15s'">
            <div class="t-bg-letter">R</div>
            <div class="t-card-glow tc-r-glow"></div>
            <div class="t-avatar" style="animation:glowPulse 3.5s ease-in-out infinite;animation-delay:-1s">
              <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="40" fill="rgba(0,255,194,0.1)"/>
                <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(0,255,194,0.25)" stroke-width="1"/>
                <path d="M40 18 L56 25 V40 C56 52 48 60 40 64 C32 60 24 52 24 40 V25 Z" fill="rgba(0,255,194,0.08)" stroke="var(--r)" stroke-width="2"/>
                <path d="M33 41 L38 47 L48 34" fill="none" stroke="var(--r)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(0,255,194,0.12)" stroke-width="2" stroke-dasharray="2 4"/>
              </svg>
            </div>
            <div class="t-role">R — Trust</div>
            <div class="t-name">Reliability</div>
            <div class="t-quote">"Software that earns its sleep."</div>
            <p class="t-desc">Systems that hold under load and at 3 AM. Everything we ship is tested, observable, and engineered for uptime — so your product is there every single time a user shows up.</p>
            <div class="t-skills">
              <span class="t-sk">Testing</span><span class="t-sk">Observability</span><span class="t-sk">99.9% Uptime</span><span class="t-sk">Scalable APIs</span><span class="t-sk">Security</span><span class="t-sk">Monitoring</span>
            </div>
            <div class="skill-bar-wrap">
              <div class="sb-row"><span class="sb-name">Uptime</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="99" style="background:var(--r)"></div></div><span class="sb-pct">99%</span></div>
              <div class="sb-row"><span class="sb-name">Test Cover</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="93" style="background:var(--r)"></div></div><span class="sb-pct">93%</span></div>
              <div class="sb-row"><span class="sb-name">Resilience</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="95" style="background:var(--r)"></div></div><span class="sb-pct">95%</span></div>
            </div>
          </div>

          <!-- CREATIVITY -->
          <div class="t-card tc-c" appReveal [delay]="'.3s'">
            <div class="t-bg-letter">C</div>
            <div class="t-card-glow tc-c-glow"></div>
            <div class="t-avatar" style="animation:glowPulse 4s ease-in-out infinite;animation-delay:-2s">
              <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="40" fill="rgba(212,168,67,0.1)"/>
                <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(212,168,67,0.25)" stroke-width="1"/>
                <path d="M40 17 L45 35 L63 40 L45 45 L40 63 L35 45 L17 40 L35 35 Z" fill="var(--c)" opacity="0.85"/>
                <circle cx="40" cy="40" r="5.5" fill="rgba(15,10,0,0.55)"/>
                <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(212,168,67,0.12)" stroke-width="2" stroke-dasharray="8 4"/>
              </svg>
            </div>
            <div class="t-role">C — Craft</div>
            <div class="t-name">Creativity</div>
            <div class="t-quote">"Details are the difference."</div>
            <p class="t-desc">Interfaces people remember. We fuse design, motion, and engineering into experiences that feel inevitable — the kind of craft that sets your product apart long before a feature comparison.</p>
            <div class="t-skills">
              <span class="t-sk">Product Design</span><span class="t-sk">Motion</span><span class="t-sk">Branding</span><span class="t-sk">UX</span><span class="t-sk">Design Systems</span><span class="t-sk">Prototyping</span>
            </div>
            <div class="skill-bar-wrap">
              <div class="sb-row"><span class="sb-name">Design</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="97" style="background:var(--c)"></div></div><span class="sb-pct">97%</span></div>
              <div class="sb-row"><span class="sb-name">Motion</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="92" style="background:var(--c)"></div></div><span class="sb-pct">92%</span></div>
              <div class="sb-row"><span class="sb-name">Originality</span><div class="sb-track"><div class="sb-fill" [attr.data-w]="94" style="background:var(--c)"></div></div><span class="sb-pct">94%</span></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    #team { padding: 100px 0 180px; position: relative; }
    .team-bg-text {
      position: absolute; font-family: 'Bebas Neue', sans-serif; font-size: 22vw;
      color: rgba(242, 237, 228, .015); top: 50%; left: 50%;
      transform: translate(-50%, -50%); white-space: nowrap; pointer-events: none; letter-spacing: 20px;
    }
    .team-header { text-align: center; margin-bottom: 90px; }
    .team-header h2 {
      font-family: 'Cormorant Garamond', serif; font-size: clamp(2.5rem, 5vw, 5rem);
      font-weight: 700; line-height: 1.05;
    }
    .team-header h2 span {
      background: linear-gradient(135deg, var(--s), var(--gold), var(--r));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .team-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .t-card {
      position: relative; overflow: hidden; 
      background: rgba(13,13,26,.7);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(212,168,67,.06);
      padding: 56px 44px 48px;
      cursor: none; 
      transition: transform .5s var(--ease-out-expo), box-shadow .5s, border-color .5s;
      border-radius: var(--radius-md);
    }
    .t-card:hover { 
      transform: translateY(-12px);
      z-index: 3;
      border-color: rgba(212,168,67,.15);
    }
    .tc-s:hover { box-shadow: 0 20px 60px rgba(255,61,26,.12), 0 0 0 1px rgba(255,61,26,.1); }
    .tc-r:hover { box-shadow: 0 20px 60px rgba(0,255,194,.1), 0 0 0 1px rgba(0,255,194,.08); }
    .tc-c:hover { box-shadow: 0 20px 60px rgba(212,168,67,.12), 0 0 0 1px rgba(212,168,67,.1); }

    .t-card-glow {
      position: absolute;
      top: -2px;
      left: 0;
      right: 0;
      height: 3px;
      opacity: 0;
      transition: opacity .4s;
      border-radius: var(--radius-md) var(--radius-md) 0 0;
    }
    .tc-s-glow { background: linear-gradient(90deg, var(--s), transparent 80%); }
    .tc-r-glow { background: linear-gradient(90deg, var(--r), transparent 80%); }
    .tc-c-glow { background: linear-gradient(90deg, var(--c), transparent 80%); }
    .t-card:hover .t-card-glow { opacity: 1; }

    .t-avatar { width: 80px; height: 80px; border-radius: 50%; margin-bottom: 32px; position: relative; overflow: hidden; }
    .t-avatar svg { width: 100%; height: 100%; }
    .tc-s .t-avatar { box-shadow: 0 0 30px rgba(255, 61, 26, .3); }
    .tc-r .t-avatar { box-shadow: 0 0 30px rgba(0, 255, 194, .2); }
    .tc-c .t-avatar { box-shadow: 0 0 30px rgba(212, 168, 67, .25); }
    .t-bg-letter {
      position: absolute; top: 10px; right: 16px; font-family: 'Bebas Neue', sans-serif;
      font-size: 9rem; line-height: 1; opacity: .06; 
      transition: opacity .5s var(--ease-out-expo), transform .6s var(--ease-out-expo);
    }
    .t-card:hover .t-bg-letter { opacity: .2; transform: scale(1.15) rotate(8deg); }
    .tc-s .t-bg-letter { color: var(--s); }
    .tc-r .t-bg-letter { color: var(--r); }
    .tc-c .t-bg-letter { color: var(--c); }
    .t-role {
      font-family: 'JetBrains Mono', monospace; font-size: .62rem;
      letter-spacing: 4px; text-transform: uppercase; margin-bottom: 14px;
    }
    .tc-s .t-role { color: var(--s); } .tc-r .t-role { color: var(--r); } .tc-c .t-role { color: var(--c); }
    .t-name { font-family: 'Cormorant Garamond', serif; font-size: 2.4rem; font-weight: 700; line-height: 1.05; margin-bottom: 8px; }
    .t-quote { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: .95rem; color: rgba(242, 237, 228, .3); margin-bottom: 28px; }
    .t-desc { font-size: .9rem; line-height: 1.85; color: rgba(242, 237, 228, .5); margin-bottom: 32px; }
    .t-skills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 36px; }
    .t-sk {
      font-family: 'JetBrains Mono', monospace; font-size: .52rem; letter-spacing: 2px;
      padding: 5px 11px; background: rgba(242,237,228,.03); border: 1px solid rgba(242,237,228,.08);
      color: rgba(242,237,228,.4); text-transform: uppercase; transition: all .3s;
      border-radius: 4px;
    }
    .t-card:hover .t-sk { 
      border-color: rgba(242,237,228,.15); 
      color: rgba(242,237,228,.7);
      background: rgba(242,237,228,.05);
    }
    .skill-bar-wrap { margin-bottom: 36px; }
    .sb-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
    .sb-name { font-family: 'JetBrains Mono', monospace; font-size: .52rem; letter-spacing: 2px; text-transform: uppercase; color: rgba(242,237,228,.3); width: 80px; }
    .sb-track { flex: 1; height: 3px; background: rgba(255,255,255,.04); position: relative; overflow: hidden; border-radius: 3px; }
    .sb-fill { 
      position: absolute; left: 0; top: 0; height: 100%; width: 0; 
      transition: width 1.5s var(--ease-out-expo);
      border-radius: 3px;
      background-image: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent);
      background-size: 200% 100%;
    }
    .t-card:hover .sb-fill {
      animation: shimmer 2s ease-in-out infinite;
    }
    .sb-pct { font-family: 'JetBrains Mono', monospace; font-size: .5rem; color: rgba(242,237,228,.3); width: 30px; text-align: right; }
    .t-link {
      font-family: 'JetBrains Mono', monospace; font-size: .62rem; letter-spacing: 3px;
      text-transform: uppercase; text-decoration: none; display: inline-flex;
      align-items: center; gap: 10px; transition: gap .3s var(--ease-out-expo);
    }
    .tc-s .t-link { color: var(--s); } .tc-r .t-link { color: var(--r); } .tc-c .t-link { color: var(--c); }
    .t-link:hover { gap: 20px; }
    .t-link::after { content: '→'; font-size: 1rem; }

    @media (max-width: 900px) { 
      .team-cards { grid-template-columns: 1fr; gap: 16px; }
      .t-card { padding: 40px 28px 36px; }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamComponent { }
