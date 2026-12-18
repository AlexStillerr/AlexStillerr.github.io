import { Skill } from "./project"

export interface PersonalInfo
{
    name:string,
    title:string,
    profession:string,
    aboutMe:string[],
    additionalInfo:string[]
    skills:Skill[]
}