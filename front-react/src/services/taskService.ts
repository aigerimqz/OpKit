import api from './api';
import type { Task } from '../models';

export function getTasks() {
  return api.get<Task[]>('tasks').then((res) => res.data);
}

export function getTask(id: string) {
  return api.get<Task>(`tasks/${id}`).then((res) => res.data);
}

export function createTask(data: { title: string; description: string }) {
  return api.post<Task>('tasks', data).then((res) => res.data);
}

export function updateTask(id: string, data: Partial<Pick<Task, 'title' | 'description' | 'status'>>) {
  return api.patch<Task>(`tasks/${id}`, data).then((res) => res.data);
}

export function deleteTask(id: string) {
  return api.delete(`tasks/${id}`).then((res) => res.data);
}