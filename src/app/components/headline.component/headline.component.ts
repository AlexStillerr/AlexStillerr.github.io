import { Component } from '@angular/core';

@Component({
  selector: 'app-headline',
  imports: [],
  template: `
    <nav class="site-nav subBackground">
      <div class="nav-links">
        <a href="/">Home</a>
        <a href="/projects">Projekte</a>
        <a href="/demos">Demos</a>
      </div>
    </nav>
   `,
  styles: `
    
    .site-nav {
      position: sticky;
      top: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      
      padding: 0.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .nav-links {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .nav-links a {
      font-size: 1rem;
    }

    @media (min-width: 768px)
    {
      .site-nav {
        flex-wrap: wrap;
        justify-content: space-between;
      }
    }
  `,
})
export class HeadlineComponent {}
