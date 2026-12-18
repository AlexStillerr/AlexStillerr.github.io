export interface Project
{
    id:number,
    img:string,
    name:string,
    year:number,
    category:Category[],
    teamSize:number,
    description:string,
    tasks:string[],
    skills:string[],
    referenceUrl?: string,
    referenceTag?: string
}

export interface Skill
{
    name:string,
    icon?:string
}

export interface SkillCount {
  name: string;
  count: number;
}

export enum Category
{
    gameDev = "Game Development",
    appDev = "App Development",
    learning = "Learning",
}