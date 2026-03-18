import { Component, signal } from '@angular/core';
import { Todo } from './pages/todo/todo';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  imports: [Todo, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todoApp');
}
