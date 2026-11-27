import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// 1. Import your new component
import { ReadingSessionComponent } from './features/reading-session/reading-session';

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Add it to the imports array here
  imports: [RouterOutlet, ReadingSessionComponent], 
  templateUrl: './app.html',
  styleUrl: './app.scss' // or .scss depending on your choice
})
export class App {
  protected readonly title = signal('reading-tracker-client');
}
