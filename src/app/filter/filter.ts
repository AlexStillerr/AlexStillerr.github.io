import { Component, computed, EventEmitter, inject, input, Input, Output } from '@angular/core';
import { SkillCount } from '../interfaces/project';
import { FilterService } from '../service/filter.service';
import { CheckboxCatagory } from '../checkbox-catagory/checkbox-catagory';

@Component({
  selector: 'app-filter',
  imports: [CheckboxCatagory],
  templateUrl: './filter.html',
  styles: `
  .filter{
    margin: 1rem;
    transition: transform 0.6s ease;
  }
  .filterContainer{
    display: flex;
    align-items: center;
    gap: 2rem;
  }
  .filterButton{
    gap: 1rem;
    display: flex;
    align-items: center;
    height: 2rem;
    border-radius: 4px;
    border: 2px solid var(--border-color);
    padding: 0 1rem 0 1rem;
  }
  .resetButton{
    height: 2rem;
    border-radius: 4px;
    border: 2px solid var(--border-color);
    padding: 0 1rem 0 1rem;
    color: white;
  }
  .filterIcon.isOpen{
    transform: rotate(180deg);
  }
  .filterDetails
  {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    transition: grid-template-rows 0.35s ease, opacity 0.25s ease;
  }

  .filterDetails.isOpen
  {
    grid-template-rows: 1fr;
    opacity: 1;
  }

  .filterDetailsContent
  {
    min-height: 0;
    overflow: hidden;
  }
  @media (prefers-reduced-motion: reduce)
  {
    .filterDetails
    {
      transition: none;
    }
  }

  .filterSkills
  {
    display: grid;
    grid-template-columns: repeat(2, minmax(5rem, 1fr));
  }

  .expandIcon
  {
      margin: 0;
      width: 1rem;
      height: 1rem;
      transition: transform 0.6s ease;
  }
  .expandIcon.isExpanded
  {
      transform: rotate(180deg);
  }
  @media (min-width: 768px)
  {
    .filterSkills
    {
      grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
      
    }
  }
  `,
})
export class Filter {
  openFilter = false;
  filterService = inject(FilterService);

  @Input() projectCount: number = 0;
  @Input() projectMax: number = 0;
  skillList = input<SkillCount[]>([]);

  @Output() filterChange = new EventEmitter<string[]>();

  selectedSkill: string[] = [];
  selectedElements: HTMLInputElement[] = [];

  //goodSkillList = computed(() => this.skillList().filter(skill => skill.count > 1));
  codingSkillList = computed(() => this.filterService.getProgrammingLanguages(this.skillList()));
  engineSkillList = computed(() => this.filterService.getEngine(this.skillList()));
  technicSkillList = computed(() => this.filterService.getImportant(this.skillList()));

  selectFilter(){
    this.filterChange.emit(this.selectedSkill);
  }

  selectSkill(event: Event )
  {
    console.log("bubu");
    const ele = (event.target as HTMLInputElement);
    const names = ele.value;
    if(this.selectedSkill.includes(names))
    {
      this.selectedSkill = this.selectedSkill.filter( s => s !== names);
      this.selectedElements = this.selectedElements.filter( e => e !== ele);
    }
    else
    {
      this.selectedSkill.push(names);
      this.selectedElements.push(ele);
    }
    this.selectFilter();
  }

  resetFilter()
  {
    this.selectedElements.forEach( e => e.checked = false);
    this.selectedElements = [];
    this.selectedSkill = [];
    this.selectFilter();
  }
}
