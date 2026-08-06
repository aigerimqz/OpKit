import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { getTasks, updateTask, deleteTask } from '../services/taskService';
import { formatDate } from '../utils/formatDate';
import type { Task, TaskStatus } from '../models';
import './TaskList.css';

interface Props {
  reloadKey: number;
}

export default function TaskList({ reloadKey }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editedTask, setEditedTask] = useState<Task | null>(null);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'ALL'>('ALL');

  const visibleTasks = statusFilter === 'ALL' ? tasks : tasks.filter((t) => t.status === statusFilter);

  useEffect(() => {
    loadTasks();
  }, [reloadKey]);

  useEffect(() => {
    const socket = io('http://localhost:3000');

    socket.on('taskUpdated', (event: { id: string; status: TaskStatus }) => {
      setTasks((prev) => prev.map((t) => (t.id === event.id ? { ...t, status: event.status } : t)));
    });

    socket.on('taskCreated', (task: Task) => {
      setTasks((prev) => (prev.some((t) => t.id === task.id) ? prev : [...prev, task]));
    });

    socket.on('taskDeleted', (event: { id: string }) => {
      setTasks((prev) => prev.filter((t) => t.id !== event.id));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  function loadTasks() {
    setIsLoading(true);
    getTasks()
      .then((data) => setTasks(data))
      .catch((err) => console.error('Error loading tasks', err))
      .finally(() => setIsLoading(false));
  }

  function startEditing(task: Task) {
    setEditedTask({ ...task });
  }

  function cancelEditing() {
    setEditedTask(null);
  }

  function saveTask() {
    if (!editedTask) return;
    updateTask(editedTask.id, editedTask)
      .then((updated) => {
        setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
        setEditedTask(null);
      })
      .catch((err) => {
        console.error('Error updating task', err);
        cancelEditing();
      });
  }

  function handleDelete(id: string) {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(id)
        .then(() => loadTasks())
        .catch((err) => console.error('Error deleting task', err));
    }
  }

  function handleStatusChange(task: Task, newStatus: TaskStatus) {
    const previousStatus = task.status;
    setTasks(tasks.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t)));

    updateTask(task.id, { status: newStatus }).catch((err) => {
      console.error('Error updating status:', err);
      setTasks(tasks.map((t) => (t.id === task.id ? { ...t, status: previousStatus } : t)));
      alert('Failed to update task status. Please try again.');
    });
  }

  return (
    <div className="container">
      <div className="task__filter">
        <label htmlFor="statusFilter">Filter by status: </label>
        <select
          id="statusFilter"
          className="type__select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as TaskStatus | 'ALL')}
        >
          <option value="ALL">All</option>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>

      <div className="task__row">
        <p className="task__name row"><img src="/task.png" alt="" /> Task Name</p>
        <p className="task__desc row"><img src="/name.png" alt="" /> Description</p>
        <p className="task__type row"><img src="/type1.png" alt="" /> Type</p>
        <p className="task__date row"><img src="/date1.png" alt="" /> Date</p>
        <p className="task__action row"></p>
      </div>

      {isLoading && (
        <div className="loading__part">
          <div className="loading__block"></div>
        </div>
      )}

      {visibleTasks.map((task) => (
        <div className="task__list" key={task.id}>
          <p className="task__name task_name_text">{task?.title}</p>
          <p className="task__desc task_desc_text">{task.description}</p>
          <select
            className="task__type type__select"
            value={task.status}
            onChange={(e) => handleStatusChange(task, e.target.value as TaskStatus)}
          >
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
          <p className="task__date">{formatDate(task.updatedAt)}</p>

          <div className="task__action">
            <button className="btn__edit task__btn" onClick={() => startEditing(task)}>
              <img src="/edit.png" alt="" />
            </button>
            <button className="btn__delete task__btn" onClick={() => handleDelete(task.id)}>
              <img src="/delete.png" alt="" />
            </button>
          </div>

          {editedTask && editedTask.id === task.id && (
            <div className="task-edit">
              <input
                type="text" className="task__input"
                value={editedTask.title}
                onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
              />
              <textarea
                className="task__textarea"
                value={editedTask.description}
                onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
              />
              <select
                className="type__select"
                value={editedTask.status}
                onChange={(e) => setEditedTask({ ...editedTask, status: e.target.value as TaskStatus })}
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
              <div className="update__btn">
                <button className="update__save__btn" onClick={saveTask}>Save</button>
                <button className="update__cancel__btn" onClick={cancelEditing}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}