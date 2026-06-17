import { Component, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RevealDirective } from '../../directives/reveal.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RevealDirective, MagneticDirective],
  template: `
    <section id="contact">
      <div class="contact-glow"></div>
      <div class="section-wrap">
        <div class="contact-grid">

          <!-- Left: info -->
          <div class="contact-info" appReveal>
            <div class="s-tag">Get In Touch</div>
            <h2>Tell us about<br>your <span>project</span>.</h2>
            <p class="ci-lead">Have an idea, a rough brief, or a product that needs rescuing? Send it over. We read every message and reply within one business day.</p>

            <div class="ci-items">
              <a href="mailto:srcai2026&#64;gmail.com" class="ci-item" appMagnetic>
                <div class="ci-ico">
                  <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="var(--gold)" stroke-width="1.5"/><path d="M4 7l8 6 8-6" stroke="var(--gold)" stroke-width="1.5" stroke-linecap="round"/></svg>
                </div>
                <div>
                  <div class="ci-label">Email Us</div>
                  <div class="ci-val">srcai2026&#64;gmail.com</div>
                </div>
              </a>
              <div class="ci-item">
                <div class="ci-ico">
                  <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="var(--r)" stroke-width="1.5"/><path d="M12 7v5l3.5 2" stroke="var(--r)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <div>
                  <div class="ci-label">Response Time</div>
                  <div class="ci-val">Within 24 hours</div>
                </div>
              </div>
              <div class="ci-item">
                <div class="ci-ico">
                  <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="10" r="3.2" stroke="var(--s)" stroke-width="1.5"/><path d="M12 21c5-4.5 7-7.6 7-11a7 7 0 10-14 0c0 3.4 2 6.5 7 11z" stroke="var(--s)" stroke-width="1.5" stroke-linejoin="round"/></svg>
                </div>
                <div>
                  <div class="ci-label">Where We Work</div>
                  <div class="ci-val">Remote · Worldwide</div>
                </div>
              </div>
            </div>

            <div class="ci-note">NDA-friendly · No obligation · Free project scoping call</div>
          </div>

          <!-- Right: form -->
          <div class="contact-form-wrap" appReveal [delay]="'.15s'">
            @if (status !== 'success') {
              <form #contactForm="ngForm" (ngSubmit)="submit(contactForm)" novalidate>
                <div class="cf-row">
                  <label class="cf-field">
                    <span class="cf-label">Your Name *</span>
                    <input type="text" name="name" [(ngModel)]="model.name" #name="ngModel" required
                           placeholder="Jane Doe" [class.invalid]="name.invalid && name.touched">
                  </label>
                  <label class="cf-field">
                    <span class="cf-label">Email *</span>
                    <input type="email" name="email" [(ngModel)]="model.email" #email="ngModel" required email
                           placeholder="jane@company.com" [class.invalid]="email.invalid && email.touched">
                  </label>
                </div>

                <div class="cf-row">
                  <label class="cf-field">
                    <span class="cf-label">Company <em>(optional)</em></span>
                    <input type="text" name="company" [(ngModel)]="model.company" placeholder="Acme Inc.">
                  </label>
                  <label class="cf-field">
                    <span class="cf-label">What can we build?</span>
                    <select name="project_type" [(ngModel)]="model.project_type" class="cf-select">
                      <option value="" disabled selected>Select a service</option>
                      <option value="Web App">Web App</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="Product Design">Product Design</option>
                      <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                      <option value="API & Integrations">API &amp; Integrations</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </label>
                </div>

                <label class="cf-field">
                  <span class="cf-label">Project Details *</span>
                  <textarea name="message" [(ngModel)]="model.message" #message="ngModel" required rows="5"
                            placeholder="Tell us what you're building, your timeline, and roughly your budget…"
                            [class.invalid]="message.invalid && message.touched"></textarea>
                </label>

                <!-- Honeypot (hidden from humans) -->
                <input type="text" name="_honey" [(ngModel)]="model._honey" class="cf-honey" tabindex="-1" autocomplete="off" aria-hidden="true">

                @if (status === 'error') {
                  <div class="cf-alert error">{{ errorMsg }}</div>
                }

                <button type="submit" class="cf-submit" [disabled]="status === 'sending'" appMagnetic>
                  <span>{{ status === 'sending' ? 'Sending…' : 'Send Message' }}</span>
                </button>
                <p class="cf-fineprint">By submitting, your message is sent securely to our team. We never share your details.</p>
              </form>
            } @else {
              <div class="cf-success">
                <div class="cf-check">
                  <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="30" stroke="var(--r)" stroke-width="2"/><path d="M20 33l8 8 16-18" stroke="var(--r)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <h3>Message sent.</h3>
                <p>Thanks for reaching out — we'll get back to you within 24 hours.</p>
                <button class="cf-again" (click)="reset()">Send another</button>
              </div>
            }
          </div>

        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    #contact { padding: 120px 0 160px; position: relative; overflow: hidden; }
    .contact-glow {
      position: absolute; inset: 0; pointer-events: none;
      background: radial-gradient(ellipse 60% 60% at 15% 30%, rgba(212,168,67,.06) 0%, transparent 60%);
    }
    .contact-grid {
      display: grid; grid-template-columns: 1fr 1.05fr; gap: 80px; align-items: start;
      position: relative; z-index: 1;
    }

    /* Info column */
    .contact-info h2 {
      font-family: 'Cormorant Garamond', serif; font-size: clamp(2.5rem, 4.5vw, 4.2rem);
      font-weight: 700; line-height: 1.05; margin-bottom: 28px;
    }
    .contact-info h2 span {
      background: linear-gradient(135deg, var(--s), var(--gold), var(--r));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .ci-lead { font-size: 1.02rem; line-height: 1.9; color: rgba(242,237,228,.5); margin-bottom: 48px; max-width: 460px; }
    .ci-items { display: flex; flex-direction: column; gap: 18px; margin-bottom: 36px; }
    .ci-item {
      display: flex; align-items: center; gap: 18px; text-decoration: none;
      padding: 18px 20px; border: 1px solid rgba(255,255,255,.05); border-radius: var(--radius-md);
      background: rgba(13,13,26,.4); transition: all .4s var(--ease-out-expo);
    }
    a.ci-item:hover { border-color: rgba(212,168,67,.25); transform: translateX(6px); }
    .ci-ico { width: 40px; height: 40px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;
      border: 1px solid rgba(255,255,255,.08); border-radius: 10px; background: rgba(255,255,255,.02); }
    .ci-ico svg { width: 20px; height: 20px; }
    .ci-label { font-family: 'JetBrains Mono', monospace; font-size: .5rem; letter-spacing: 3px; text-transform: uppercase; color: rgba(242,237,228,.35); margin-bottom: 5px; }
    .ci-val { font-size: .95rem; color: var(--white); }
    .ci-note { font-family: 'JetBrains Mono', monospace; font-size: .55rem; letter-spacing: 2px; text-transform: uppercase; color: rgba(242,237,228,.3); }

    /* Form column */
    .contact-form-wrap {
      background: var(--glass-bg); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,.06); border-radius: var(--radius-lg);
      padding: 44px; box-shadow: var(--shadow-card);
    }
    .cf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .cf-field { display: block; margin-bottom: 22px; }
    .cf-label { display: block; font-family: 'JetBrains Mono', monospace; font-size: .55rem; letter-spacing: 2px; text-transform: uppercase; color: rgba(242,237,228,.45); margin-bottom: 10px; }
    .cf-label em { font-style: normal; color: rgba(242,237,228,.25); text-transform: none; letter-spacing: 0; }
    .cf-field input, .cf-field textarea, .cf-field select {
      width: 100%; background: rgba(3,3,10,.5); border: 1px solid rgba(255,255,255,.08);
      border-radius: var(--radius-sm); padding: 14px 16px; color: var(--white);
      font-family: 'Syne', sans-serif; font-size: .92rem; cursor: text;
      transition: border-color .3s, box-shadow .3s, background .3s;
    }
    .cf-field select { cursor: pointer; appearance: none;
      background-image: linear-gradient(45deg, transparent 50%, rgba(242,237,228,.4) 50%), linear-gradient(135deg, rgba(242,237,228,.4) 50%, transparent 50%);
      background-position: calc(100% - 20px) calc(1.15em), calc(100% - 15px) calc(1.15em);
      background-size: 5px 5px, 5px 5px; background-repeat: no-repeat;
    }
    .cf-field textarea { resize: vertical; min-height: 120px; line-height: 1.6; }
    .cf-field input::placeholder, .cf-field textarea::placeholder { color: rgba(242,237,228,.25); }
    .cf-field input:focus, .cf-field textarea:focus, .cf-field select:focus {
      outline: none; border-color: var(--gold); background: rgba(3,3,10,.7);
      box-shadow: 0 0 0 3px rgba(212,168,67,.08);
    }
    .cf-field input.invalid, .cf-field textarea.invalid { border-color: rgba(255,61,26,.6); }
    .cf-field select option { background: var(--deep); color: var(--white); }

    .cf-honey { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; pointer-events: none; }

    .cf-submit {
      width: 100%; margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: .72rem;
      letter-spacing: 3px; text-transform: uppercase; padding: 18px; font-weight: 700;
      color: var(--bg); background: var(--gold); border: none; border-radius: var(--radius-sm);
      cursor: pointer; position: relative; overflow: hidden; transition: all .4s var(--ease-out-expo);
    }
    .cf-submit::before {
      content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, var(--ember), var(--gold));
      transform: scaleX(0); transform-origin: left; transition: transform .5s var(--ease-out-expo);
    }
    .cf-submit:hover:not(:disabled)::before { transform: scaleX(1); }
    .cf-submit:hover:not(:disabled) { box-shadow: var(--shadow-glow-gold); transform: translateY(-2px); }
    .cf-submit span { position: relative; z-index: 1; }
    .cf-submit:disabled { opacity: .6; cursor: wait; }

    .cf-fineprint { font-family: 'JetBrains Mono', monospace; font-size: .5rem; letter-spacing: 1px; color: rgba(242,237,228,.25); text-align: center; margin-top: 16px; line-height: 1.6; }

    .cf-alert { padding: 14px 16px; border-radius: var(--radius-sm); font-size: .82rem; margin-bottom: 18px; line-height: 1.5; }
    .cf-alert.error { background: rgba(255,61,26,.08); border: 1px solid rgba(255,61,26,.3); color: #ff8b78; }

    /* Success state */
    .cf-success { text-align: center; padding: 30px 10px; }
    .cf-check { width: 88px; height: 88px; margin: 0 auto 28px; animation: breathe 3s ease-in-out infinite; }
    .cf-check svg { width: 100%; height: 100%; filter: drop-shadow(0 0 16px rgba(0,255,194,.3)); }
    .cf-success h3 { font-family: 'Cormorant Garamond', serif; font-size: 2.4rem; font-weight: 700; margin-bottom: 14px; color: var(--white); }
    .cf-success p { color: rgba(242,237,228,.5); line-height: 1.8; max-width: 360px; margin: 0 auto 28px; }
    .cf-again {
      font-family: 'JetBrains Mono', monospace; font-size: .6rem; letter-spacing: 3px; text-transform: uppercase;
      padding: 12px 28px; background: transparent; color: var(--gold); border: 1px solid rgba(212,168,67,.3);
      border-radius: var(--radius-sm); cursor: pointer; transition: all .3s;
    }
    .cf-again:hover { border-color: var(--gold); box-shadow: 0 0 20px rgba(212,168,67,.15); }

    @media (max-width: 900px) {
      .contact-grid { grid-template-columns: 1fr; gap: 48px; }
      .contact-form-wrap { padding: 32px 24px; }
      .cf-row { grid-template-columns: 1fr; gap: 0; }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  model = { name: '', email: '', company: '', project_type: '', message: '', _honey: '' };
  status: 'idle' | 'sending' | 'success' | 'error' = 'idle';
  errorMsg = '';

  // FormSubmit.co — no API key needed. Leads are delivered to this inbox.
  // First submission triggers a one-time activation email to this address; click it once to go live.
  private readonly endpoint = 'https://formsubmit.co/ajax/srcai2026@gmail.com';

  constructor(private cdr: ChangeDetectorRef) {}

  async submit(form: NgForm): Promise<void> {
    if (form.invalid) {
      Object.values(form.controls).forEach((c) => c.markAsTouched());
      this.cdr.markForCheck();
      return;
    }

    // Honeypot tripped — silently pretend success, drop the spam.
    if (this.model._honey) {
      this.status = 'success';
      this.cdr.markForCheck();
      return;
    }

    this.status = 'sending';
    this.cdr.markForCheck();

    let res: Response;
    try {
      res = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: this.model.name,
          email: this.model.email,
          company: this.model.company || '—',
          project_type: this.model.project_type || '—',
          message: this.model.message,
          _subject: 'New project lead — SRC website',
          _template: 'table',
          _captcha: 'false',
        }),
      });
    } catch (err) {
      // Request never reached the server (offline, CORS, or blocked by an ad/tracker/shield).
      console.error('[contact] request failed to reach FormSubmit:', err);
      this.status = 'error';
      this.errorMsg =
        "Couldn't reach our mail service — it may be blocked by a browser shield or ad-blocker. Please email us directly at srcai2026@gmail.com.";
      this.cdr.markForCheck();
      return;
    }

    const data = await res.json().catch(() => ({}) as any);
    const succeeded = res.ok && (data.success === 'true' || data.success === true);

    if (succeeded) {
      this.status = 'success';
      this.model = { name: '', email: '', company: '', project_type: '', message: '', _honey: '' };
      form.resetForm();
    } else {
      // Got a response, but FormSubmit didn't accept it. Surface the real reason.
      console.warn('[contact] FormSubmit did not accept the submission:', res.status, data);
      const reason = String(data?.message || '').toLowerCase();
      if (reason.includes('activat') || reason.includes('confirm')) {
        this.errorMsg =
          'Almost there — this form needs a one-time activation. Check srcai2026@gmail.com for the FormSubmit confirmation email, click "Activate Form", then send again.';
      } else {
        this.errorMsg =
          "Couldn't send your message just now. Please email us directly at srcai2026@gmail.com and we'll jump on it.";
      }
      this.status = 'error';
    }
    this.cdr.markForCheck();
  }

  reset(): void {
    this.status = 'idle';
    this.cdr.markForCheck();
  }
}
