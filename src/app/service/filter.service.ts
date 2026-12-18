import { Injectable } from "@angular/core";
import { SkillCount } from "../interfaces/project";

@Injectable({
    providedIn: 'root',
})
export class FilterService
{
    coding = ["C#", "C++", "Java", "Python", "JavaScript", "TypeScript", "CSS", "XML"];
    engine = ["Unity", "Cocos2d-x", "Pygame", "BitEngine", "Interne Engine", "VS Code"];
    important = ["Test", "KI", "AI", "UI", "WPF"];

    getProgrammingLanguages(all: SkillCount[]): SkillCount[]
    {
        return this.getFilteresSkills(all, this.coding);
    }

    getEngine(all: SkillCount[]): SkillCount[]
    {
        return this.getFilteresSkills(all, this.engine);
    }

    getImportant(all: SkillCount[]): SkillCount[]
    {
        return this.getFilteresSkills(all, this.important);
    }

    getFilteresSkills(all: SkillCount[], included: string[] ): SkillCount[]
    {
        return all.filter(skill => included.includes(skill.name));
    }

// KI & Gameplay: KI, AI/ML, Game Logic, Game Design
// UI & Desktop: UI, UI Builder, WPF, Windows Forms, XAML
// Plattformen: Android, Mobile, Nintendo DS, Windows Phone
// Netzwerk & APIs: Netzwerk, HttpClient, Google API, GameSparks
// Testing & Qualität: Unittests, Google Tests
// Tools & Gestaltung: Cocos Builder, Doxygen, PixelArt
// Architektur: Dependency Injection, Message-Systeme

}