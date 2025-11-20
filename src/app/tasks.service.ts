import { Injectable } from '@angular/core';
import { Task } from './tasks.store';

const STORAGE_KEY = 'my-tasks';

@Injectable({ providedIn: 'root' })
export class TasksService {
  saveTask(tasks: Task[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  loadTasks(): Task[] {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    return storedTasks ? (JSON.parse(storedTasks) as Task[]) : [];
  }
}
