import { Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome.component/welcome.component';
import { ProjectOverview } from './project-overview/project-overview';
import { GamesComponent } from './games/games';
import { CodeSamples } from './code-samples/code-samples';

export const routes: Routes = [
    {
        path: 'projects',
        component:ProjectOverview,
        title: "Alex Stiller Portfolio"
    },
    {
        path: 'games',
        component:GamesComponent,
        title: "Alex Stiller Portfolio - Games"
    },
    {
        path: 'demos',
        component:CodeSamples,
        title: "Alex Stiller Portfolio - Sampes"
    },
    {
        path: '',
        component:WelcomeComponent,
        title: "Alex Stiller Portfolio"
    }
];
