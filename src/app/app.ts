import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BottomlineComponent } from "./components/bottomline.component/bottomline.component";
import { HeadlineComponent } from "./components/headline.component/headline.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BottomlineComponent, HeadlineComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Portfolio');
}
