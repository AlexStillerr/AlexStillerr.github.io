import { Component, inject } from '@angular/core';
import { ProjectService } from '../service/project.service';
import { Project } from '../interfaces/project';
import { ProjectComponent } from '../components/project.component/project.component';
import { Filter } from '../filter/filter';


@Component({
  selector: 'project-overview',
  imports: [ProjectComponent, Filter],
  templateUrl: './project-overview.html',
  styles: `
  .projectList{
    display: grid;
    margin: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
  }

  .sorted{
    display: flex;
  }
  @media (min-width: 768px)
  {
    .projectList{
      margin: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
    }
  }
  `,
})
export class ProjectOverview {
  projectService = inject(ProjectService);
  
  allProjects = this.projectService.getProjekte(null).sort( (a,b) => b.year - a.year);
  selectedProjects: Project[] = this.allProjects;
  
 // importantSkills = this.projectService.getSkills().filter(skill => skill.count > 1).map( skill => skill.name );
  importantSkills = this.projectService.getSkills().sort( (a,b) => b.count - a.count );//.map( skill => skill.name );

  skillTable = "nix";
  changeSelectedProjects(skills: string[]) {
    if (skills === undefined || skills === null || skills.length === 0) {
      this.selectedProjects = this.allProjects;
    } else {
      this.skillTable = skills.join(", ");
      this.selectedProjects = this.allProjects.filter(project => skills.every(skill => project.skills.includes(skill)));
    }
  }

  // sorting

}
