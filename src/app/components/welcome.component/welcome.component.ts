import { Component, inject } from '@angular/core';
import { ProjectComponent } from "../project.component/project.component";
import { ProjectService } from '../../service/project.service';
import { Project } from '../../interfaces/project';
import { PersonalInfoService } from '../../service/personalInfoService';

@Component({
  selector: 'app-welcome',
  imports: [ProjectComponent],
  template: `
  <section class="image">
    <div class="headeroverlay"></div>
    <div class="headercontent">
      <h2><strong>{{ personalInfoService.getPersonalInfo().title }}</strong><strong>[{{ personalInfoService.getPersonalInfo().profession }}]</strong></h2>
    </div>
  </section>
  <section class="projectOverview">
    <h3>Über mich</h3>
    @for (fact of myInfo; track $index) {
      <p  class="fact">{{ fact }}</p>
    }
  </section>
  <section class="projectOverview">
    <article class="projectListContainer">
      <h3>Lieblingsprojekte</h3>
      <div class="projectList">
        @for (item of selectedProjects; track item.id) {
          <app-project [project]="item" class="subBackground"> </app-project>
        }
      </div>
    </article>
    <article>
      <h3>Weitere Projekte</h3>
      <a class="projectLink" href="/projects"><img class="projectImage subBackground" src="converted/Projekte.png" alt="To Project image"></a>
    </article>
    <article>
      <h3>Aktuelles Projekt</h3>
      <div  class="projectList">
        @for (item of currentProjects; track item.id) {
          <app-project [project]="item" class="subBackground"> </app-project>
        }
      </div>
    </article>
  </section>
  `,
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  personalInfoService = inject(PersonalInfoService);
  
  projectService = inject(ProjectService);

  importantProjectIDs:number[] = [1, 4];
  currentProjectIDs:number[] = [24];
  selectedProjects:Project[] = this.projectService.getProjekte(null).filter((project) => this.importantProjectIDs.includes(project.id));
  currentProjects:Project[] = this.projectService.getProjekte(null).filter((project) => this.currentProjectIDs.includes(project.id));
  myInfo = this.personalInfoService.getPersonalInfo().aboutMe;
}
