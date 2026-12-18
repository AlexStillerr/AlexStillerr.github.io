import { CreateAllProjects } from "./ProjectGeneration.js";   

document.addEventListener("DOMContentLoaded", (event) =>
{
    try
    {
        CreatePersonal();
        CreateAllProjects();
    }
    catch(err)
    {
        console.error(err);
    }

});

async function CreatePersonal()
{
    const url = new URL("./personal.json", import.meta.url);
    const response = await fetch(url);
    if(!response.ok)
        throw new Error(`Hey ${response.status}`);

    const personal = await response.json();
    const header = document.querySelector("#header");
    if(header)
    {
        const eleName = document.createElement("h1");
        eleName.textContent = "Alexander Stiller";
        const eleTitle = document.createElement("p");
        eleTitle.textContent = personal.title;

        header.append(eleName, eleTitle);
    }
}