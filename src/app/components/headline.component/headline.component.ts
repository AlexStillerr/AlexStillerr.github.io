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
    {/*
      .site-nav {
        flex-wrap: wrap;
        justify-content: space-between;
      }

      .nav-links {
        width: 100%;
        max-height: 0;
        overflow: hidden;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.75rem;
        margin-top: 0.9rem;
        transition: max-height 0.3s ease, opacity 0.3s ease;
        opacity: 0;
      }

      .nav-links a {
        width: 100%;
        padding: 0.6rem 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }*/
    }
  `,
})
export class HeadlineComponent {}
