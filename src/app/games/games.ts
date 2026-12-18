import { Component } from '@angular/core';

@Component({
  selector: 'app-games',
  imports: [],
  templateUrl: './games.html',
  styles: `
  .gameContainer {
    margin-top: 2rem;
    width: 100%;
    height: 80vh;
  }
  .games{
      display: flex;
      flex-direction: column;
      margin: 0 2rem 2rem 2rem;
  }
  .projectLi{
    
    
  }
  .codeSamples
  {
    align-content: center;
    justify-content: center;
  }
  .projectImag
  {
      border-radius: 4px;
      border: 2px solid var(--border-color);
      padding: 1rem;
      width: 80%;
  }
  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
  `,
})
export class GamesComponent {}
