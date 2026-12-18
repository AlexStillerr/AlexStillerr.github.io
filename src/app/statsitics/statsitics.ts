import { Component, inject, Input } from '@angular/core';
import { Project } from '../interfaces/project';
import { ProjectService } from '../service/project.service';




@Component({
  selector: 'app-statsitics',
  imports: [],
  templateUrl: './statsitics.html',
  styles: `
  .skillList{
    display: grid;
    margin: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 20px;
  }
  `,
})
export class Statsitics {
  projectService = inject(ProjectService);
  skillTable = this.projectService.getSkills();

  oneTimeSkills = this.skillTable.filter(skill => skill.count === 1).map(skill => skill.name);
  usedSkills = this.skillTable.filter(skill => skill.count > 1);
}
