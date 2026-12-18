import { Component, input, Input, output } from '@angular/core';
import { SkillCount } from '../interfaces/project';

@Component({
  selector: 'app-checkbox-catagory',
  imports: [],
  templateUrl: './checkbox-catagory.html',
  styles: `
  .checkboxHead{
    margin-bottom: 0.2rem;
    
  }
  .checkboxSection
  {
    display: grid;
    grid-template-columns: repeat(2, minmax(5rem, 1fr));
  }
  @media (min-width: 768px)
  {
    .checkboxSection
    {
      grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
      
    }
  }
  `,
})
export class CheckboxCatagory {
  @Input() skillList: SkillCount[] = [];
  
  @Input() title: string = "";
  @Input() titleLayout: string = "";
  
  onSelected = output<Event>();
  
  selectBox(event: Event) {
    
    this.onSelected.emit(event);
  }
}
