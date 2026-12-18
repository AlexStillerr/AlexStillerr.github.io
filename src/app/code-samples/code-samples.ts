import { Component } from '@angular/core';

@Component({
  selector: 'app-code-samples',
  imports: [],
  templateUrl: './code-samples.html',
  styles: `
  .demos{
      
      margin: 0 2rem 2rem 2rem;
  }
  .codeSamples
  {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-items: center;
  }
  .sampleLink{  
    display: flex;
    justify-content: center;
  }
  .sampleImage
  {
      border-radius: 4px;
      border: 2px solid var(--border-color);
      padding: 1rem;
      width: 80%;
      margin-bottom: 2rem;
  }
    .gameSample {
  }
  `,
})
export class CodeSamples {}
