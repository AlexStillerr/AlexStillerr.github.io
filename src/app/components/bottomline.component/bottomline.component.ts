import { Component } from '@angular/core';

@Component({
  selector: 'app-bottomline-component',
  imports: [],
  template: `
  <section id="contact" class="contact-section">
    <p class="primaryColor contact-head">Kontakt</p>
    <div class="contact-parts">
      <div class="contact-links">
        <a href="https://www.linkedin.com/in/alexander-stiller-9787885/" target="_blank" rel="noopener noreferrer" class="textColor">LinkedIn</a>
        <a href="https://www.xing.com/profile/Alex_Stiller3/" target="_blank" rel="noopener noreferrer" class="textColor">Xing</a>
        <a href="https://www.codingame.com/profile/e77b542d2dfb7812aeb8bb8e2a1e42cb619234" target="_blank" rel="noopener noreferrer" class="textColor">Codinggame</a>
      </div>
      <div class="copyright textSecondColor">
        © 2026 Alexander Stiller
      </div>
    </div>
  </section>
     `,
  styles: `
  
    .contact-section {
      border-top: 1px solid rgba(255, 255, 255, 0.12);
    }
    .contact-parts
    {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
    }
    .contact-head{
      font-size: large;
      margin: 0.2rem;
    }
    .contact-links {
      display: flex;
      margin-left: 0.2rem;
      gap: 1rem;
    }
    .copyright {
      padding-right: 0.5rem;
      padding-bottom: 0.2rem;
      font-size: 0.9rem;
    }
    @media (min-width: 768px)
    {
      :host {
        display: block;
        padding: 0 0 1rem 1rem;
      }
      .contact-links a {
        padding: 0.55rem 0.8rem;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 0.55rem;
        transition: transform 0.2s ease, background 0.2s ease;
      }
      .contact-links a:hover,
      .contact-links a:focus-visible {
        background: rgba(96, 165, 250, 0.12);
        transform: translateY(-1px);
      }
    }
  `,
})
export class BottomlineComponent {}
