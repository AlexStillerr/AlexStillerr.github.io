import { Component, Input } from '@angular/core';
import { Project } from '../../interfaces/project';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-project',
  imports: [MatCardModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css',
})
export class ProjectComponent {
  @Input({required : true}) project: Project | null = null;
  
  showDetails:boolean = false;

  engine = this.project?.skills[0];
  language = "Language";
  skills = "Skills";
  projectType = "Project Type";

  hasTeam:boolean = true;
  
  toggleDetails()
  {
    this.showDetails = !this.showDetails;
  }

  hasTeamSize(project: Project | null):boolean
  {
    
    return project !== null && project.teamSize !== undefined;
  }

  getVisual(skill: string): string
  {
    switch(skill)
    {
      case "Unity":
      case "Cocos2d-x":
      case "Visual Studio":
      case "BitEngine":
      case "Nintendo DS":
      case "VS Code":
      case "Nintendo":
      case "Interne Engine":
      case "Pygame":
      case "Vision Engine":
        return "engine";
      case "C#":
      case "C++":
      case "Java":
      case "Python":
      case "JavaScript":
      case "TypeScript":
      case "CSS":
      case "XML":
      case "UXML":
      case "NoSQL":
        return "language";
    }
    return "normal";
  }
}
