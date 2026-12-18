import { Injectable } from "@angular/core";
import { PersonalInfo } from "../interfaces/personalInfo";
import personalData from "../../assets/js/Personal.json"
import { Skill } from "../interfaces/project";

@Injectable({
    providedIn: 'root',
})
export class PersonalInfoService
{
    getPersonalInfo() : PersonalInfo
    {
        return this.personalInfo;
    } 
    
    private mainSkills: Skill[] = personalData.skill.map(skill => ({ name: skill, icon: ""  }));

    private personalInfo: PersonalInfo = {
        name: "Alexander Stiller",
        title: personalData.title,
        profession: personalData.profession,
        aboutMe: personalData.aboutMe,
        additionalInfo: personalData.personal,
        skills: this.mainSkills
    };

}


//     "title":"Spiele- & Anwendungsentwickler | C#, Unity, C++, AI",
//     "aboutMe":["Ich entwickle Spiele und Anwendungen mit einem starken Fokus auf saubere Architektur, Clean Code und Performance.",
//         "Mein Schwerpunkt liegt auf Künstlicher Intelligenz, prozeduralen Systemen sowie der Entwicklung von Tools und benutzerfreundlichen Anwendungen.",
//         "Ich arbeite gerne im Team, schätze konstruktives Feedback und habe Spaß daran, gemeinsam durchdachte und nutzerfreundliche Lösungen zu entwickeln."],
//     "personal":["In meiner Freizeit nehme ich gerne an Game Jams sowie am „Codinggame - Botprogrammierung“ teil.",
//         "Besonders begeistern mich 2D- und Pixelart-Spiele, weshalb ich mir Pixelart selbst beibringe.",
//         "Darüber hinaus pflege ich meine Leidenschaft für Brettspiele - sowohl analog als auch digital.",
//         "Vor einigen Jahren habe ich Zeltlager für Kinder und Jugendliche geplant, gestaltet und geleitet.",
//         "Aus Zeitgründen habe ich diese Aufgabe inzwischen abgegeben, die Erfahrungen aus dieser Zeit prägen jedoch bis heute meine Teamarbeit und Organisation."],
//     "skill":["C#","Unity",".NET","C++","Python","AI für Games","Automated-Test","Game Logic","ScrumMaster"],
//     "subskill":["Git / GitHub","Machine Learning", "WPF / Windows Form", "Unity UI Builder", "UI/UX Design", "JavaScript", "GameSparks", "SQL / NoSQL",
//            "Netzwerk ", "Unreal Engine", "Nintendo Switch", "Nintendo DS", "Goggle tests", "Cocos2d-x", "Java", "Jira", "Redmine", "Asprite", "Pixelart", "Photoshop", 
//            "docker"]
