
export function CreateAllProjects()
{
    
    CreateProject({name:"Diese Webseite"});
}

class Project
{

}

const CreateProject = (project) =>
{
    const main = document.querySelector("#gameProjects");

    const mainDiv = document.createElement("div");
    mainDiv.classList.add("project");

    const name = document.createElement("h3");
    
    name.textContent = project.name;



    mainDiv.append(name);
    main.appendChild(mainDiv);
}

const template = 
'<div class="project">' +
    '<img src=`assets/img/converted/${img}.png` alt="Screenshot">' +
    '<h3>name</h3>' +
    '<p><b>Teamgröße:</b> 4-7 Programmierer</p>'+
    '<p><b>Beschreibung:</b> description</p>' +
    '<p><b>Meine Aufgaben:</b></p>' +
    '<ul>'+
        '<li>tasks</li>'+
    '</ul>' +
    '<div class="skills">'
        '<div class="skill">skills</div>'
    '</div>'
    '<br>'
    '<p><a href=refrence.link target="_blank" rel="noopener noreferrer">refrence.title</a></p>'
'</div>'