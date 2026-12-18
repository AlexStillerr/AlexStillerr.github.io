import { Injectable } from "@angular/core";
import { Category, Project, Skill, SkillCount } from "../interfaces/project";
import projectData from "../../assets/js/Projects.json"

@Injectable({
    providedIn: 'root',
})
export class ProjectService
{

    getProjekte(category:Category | null) : Project[]
    {
        if(category === null)
            return this.projectList;
        
        return this.projectList.filter( p => p.category.includes(category));
    }

    getSkills() : SkillCount[]
    {
        const skillTable = this.projectList.reduce((acc: SkillCount[], project) => {
        project.skills.forEach(skill => {
            const existingSkill = acc.find(s => s.name === skill);
            if (existingSkill) {
                existingSkill.count++;
            } else {
                acc.push({ name: skill, count: 1 });
            }
            });
            return acc;
        }, []);
        return skillTable;
    }

    private projectList: Project[] = projectData.map((p: any) => ({
            id: p.id,
            img: p.img,
            name: p.name,
            year: p.year,
            category: p.category as Category[],
            teamSize: p.teamSize,
            description: p.description,
            tasks: p.tasks,
            skills: p.skills,
            referenceUrl: p.referenceUrl,
            referenceTag: p.referenceTag
            }));

}