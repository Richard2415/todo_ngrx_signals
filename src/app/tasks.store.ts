import { computed, effect, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { TasksService } from './tasks.service';

export type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export type Filter = 'all' | 'active' | 'completed';

type TaskState = {
  tasks: Task[];
  filter: Filter;
};

const initalState: TaskState = {
  tasks: [],
  filter: 'all',
};

let storageService: TasksService;

export const TasksStore = signalStore(
  withState(initalState),

  withComputed(({ tasks, filter }) => ({
    filteredTasks: computed(() => {
      const allTasks = tasks();

      switch (filter()) {
        case 'active':
          return allTasks.filter((t) => !t.completed);
        case 'completed':
          return allTasks.filter((t) => t.completed);
        default:
          return allTasks;
      }
    }),

    activeTaskCount: computed(() => tasks().filter((t) => !t.completed).length),
  })),

  withMethods((store) => ({
    addTask(title: string) {
      if (!title.trim()) return;

      const newTask: Task = {
        id: crypto.randomUUID(),
        title: title,
        completed: false,
      };

      patchState(store, (state) => ({
        tasks: [...state.tasks, newTask],
      }));
    },

    toggleTask(id: string) {
      patchState(store, (state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
      }));
    },

    setFilter(filter: Filter) {
      patchState(store, { filter });
    },

    loadTaskFromStorage() {
      const tasks = storageService.loadTasks();
      patchState(store, { tasks });
    },
  })),

  withHooks((store) => {
    storageService = inject(TasksService);

    return {
      onInit() {
        store.loadTaskFromStorage(),
          effect(() => {
            console.log('Tasks changed, saving to local storage');

            storageService.saveTask(store.tasks());
          });
      },
    };
  })
);
