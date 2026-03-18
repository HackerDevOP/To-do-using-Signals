import { Component, computed, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ITodo } from './todo-type';
import { form, required, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-todo',
  template: `<div
    class="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
  >
    <div class="p-6 bg-white border-b border-slate-100">
      <h1 class="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-6">
        <i data-lucide="check-square" class="text-blue-600"></i>
        Task Manager
      </h1>
      <!-- task form  -->
      <div class="flex space-x-2 items-center">
        <input
          [formField]="taskForm.task"
          type="text"
          placeholder="Add a new task..."
          class="w-full pl-4 pr-12 py-3 bg-slate-100 border-transparent rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-700"
        />
        @if (editMode()) {
          <button
            [disabled]="!taskForm().valid()"
            (click)="onUpdateTask()"
            class=" right-2 p-2 border border-purple-600 hover:border-pink-600 text-purple-600 hover:text-pink-600 rounded-lg transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-6"
            >
              <path
                fill-rule="evenodd"
                d="M11.47 13.28a.75.75 0 0 0 1.06 0l7.5-7.5a.75.75 0 0 0-1.06-1.06L12 11.69 5.03 4.72a.75.75 0 0 0-1.06 1.06l7.5 7.5Z"
                clip-rule="evenodd"
              />
              <path
                fill-rule="evenodd"
                d="M11.47 19.28a.75.75 0 0 0 1.06 0l7.5-7.5a.75.75 0 1 0-1.06-1.06L12 17.69l-6.97-6.97a.75.75 0 0 0-1.06 1.06l7.5 7.5Z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        } @else {
          <button
            [disabled]="!taskForm().valid()"
            (click)="onAddTask()"
            class=" right-2 p-2 border border-purple-600 hover:border-pink-600 text-purple-600 hover:text-pink-600 rounded-lg transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-6"
            >
              <path
                fill-rule="evenodd"
                d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        }
        <button
          (click)="resetTaskInput()"
          class=" right-2 p-2 border border-purple-600 hover:border-pink-600 text-purple-600 hover:text-pink-600 rounded-lg transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="size-6"
          >
            <path
              fill-rule="evenodd"
              d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918Z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
    <!-- list of tasks -->
    <div class="max-h-100 overflow-y-auto">
      @for (item of taskList(); track $index) {
        <div
          class="flex items-center justify-between p-4 bg-slate-50/50 border-b border-slate-50 group"
        >
          <div class="flex items-center gap-4">
            <input
              (click)="taskStatusChange(item.id)"
              [disabled]="editMode()"
              type="checkbox"
              [checked]="item.completed"
              (change)="item.completed = !item.completed"
              class="text-emerald-500"
            />
            <div>
              <p
                (click)="editTask(item.id)"
                [ngClass]="
                  item.completed
                    ? 'line-through text-slate-400 text-sm'
                    : 'text-slate-800 font-medium hover:underline cursor-pointer'
                "
              >
                {{ item.task }}
              </p>
              <p class="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                <i data-lucide="calendar" size="12"></i>
                {{ item.createdDate | date: 'short' }}
              </p>
            </div>
          </div>
          <button
            (click)="onDeleteTask(item.id)"
            class="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-6"
            >
              <path
                fill-rule="evenodd"
                d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      }
    </div>
    <!-- footer -->
    <div
      class="p-4 flex items-center justify-between bg-slate-50 border-t border-slate-100 text-center"
    >
      <p class="text-xs text-slate-400 font-medium uppercase tracking-wider">
        {{ activeTask().length }} Tasks Remaining
      </p>
      <button
        (click)="deleteCompletedTask()"
        class="text-xs text-slate-400 hover:cursor-pointer hover:underline hover:text-red-500 font-medium uppercase tracking-wider"
      >
        {{ completedTask().length }} Delete completed tasks
      </button>
    </div>
  </div>`,
  host: {
    class: 'bg-slate-50 min-h-screen flex items-center justify-center p-4',
  },
  imports: [CommonModule, FormField],
})
export class Todo implements OnInit {
  activeTask = computed(() => this.taskList().filter((item) => !item.completed));
  completedTask = computed(() => this.taskList().filter((item) => item.completed));

  //edit mode
  editMode = signal(false);

  // task list variable
  protected readonly taskList = signal<ITodo[]>([
    {
      id: 1,
      task: 'Complete the project documentation',
      completed: false,
      createdDate: new Date('2026-03-15T10:30:00'),
    },
    {
      id: 2,
      task: 'Review pull requests for the UI overhaul',
      completed: true,
      createdDate: new Date('2026-03-16T14:20:00'),
    },
    {
      id: 3,
      task: 'Set up Lucide icons and Tailwind configuration',
      completed: true,
      createdDate: new Date('2026-03-17T09:00:00'),
    },
    {
      id: 4,
      task: 'Implement dark mode support',
      completed: false,
      createdDate: new Date('2026-03-18T11:45:00'),
    },
    {
      id: 5,
      task: 'Finalize API integration for the dashboard',
      completed: false,
      createdDate: new Date(), // Sets to current time
    },
  ]);

  // model
  protected readonly taskModel = signal<ITodo>({
    id: 0,
    task: '',
    completed: false,
    createdDate: new Date(),
  });

  // form
  protected readonly taskForm = form(this.taskModel, (rootPath) => {
    required(rootPath.task, { message: 'Task is required' });
  });

  // reset task input
  resetTaskInput() {
    this.taskModel.set({
      id: 0,
      task: '',
      completed: false,
      createdDate: new Date(),
    });
    this.editMode.set(false);
  }

  // completed task delete
  deleteCompletedTask() {
    this.taskList.update((prev) => prev.filter((task) => !task.completed));
  }

  // task status change
  taskStatusChange(id: number) {
    this.taskList.update((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }

  // add task
  onAddTask() {
    if (this.taskForm().valid()) {
      const newTask = this.taskForm().value();
      newTask.id = Math.floor(Math.random() * 1000);
      newTask.createdDate = new Date();
      console.log(newTask);
      const existTast = this.taskList().find((task) => task.task === newTask.task);
      if (existTast) {
        alert('Task already exists');
        return;
      }
      this.taskList.update((prev) => [...prev, newTask]);
      this.resetTaskInput();
    } else {
      console.log('invalid form');
    }
  }

  // delete task
  onDeleteTask(id: number) {
    this.taskList.update((prev) => prev.filter((task) => task.id !== id));
  }

  // update task
  onUpdateTask() {
    if (this.taskForm().valid()) {
      const updatedTask = this.taskForm().value();
      this.taskList.update((prev) =>
        prev.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
      );
      this.editMode.set(false);
      this.resetTaskInput();
    } else {
      console.log('invalid form');
    }
  }

  // edit task
  editTask(id: number) {
    this.editMode.set(true);
    const filterTask = this.taskList().filter((item) => item.completed === false);

    const task = filterTask.find((task) => task.id === id);
    if (task) {
      this.taskModel.set(task);
    }
  }

  // ngOnInit
  ngOnInit(): void {
    this.taskList();
    console.log(this.taskList());
    // console.log(this.activeTask());
    // console.log(this.completedTask())
  }
}
