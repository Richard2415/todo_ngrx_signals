import { Component, inject, signal } from '@angular/core';
import { Filter, TasksStore } from './tasks.store';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [TasksStore],
})
export class AppComponent {
  protected readonly title = signal('todo_ngrx_signals');

  readonly store = inject(TasksStore);

  newTaskTitle = '';

  addTask() {
    this.store.addTask(this.newTaskTitle);
    this.newTaskTitle = '';
  }

  setFilter(filter: Filter) {
    this.store.setFilter(filter);
  }
}
