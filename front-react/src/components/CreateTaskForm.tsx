import { useState, type ChangeEvent, type FormEvent } from 'react';
import { createTask } from '../services/taskService';
import './CreateTaskForm.css';

interface Props {
  onTaskCreated: () => void;
}

export default function CreateTaskForm({ onTaskCreated }: Props) {
  const [task, setTask] = useState({ title: '', description: '' });

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setTask({ ...task, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    createTask(task)
      .then(() => onTaskCreated())
      .catch((err) => console.error('Error on creating task', err));
  }

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <div className="form__group">
          <input type="text" name="title" placeholder="Task Title" className="form__input input"
            value={task.title} onChange={handleChange} required />
        </div>
        <div className="form__group">
          <textarea name="description" placeholder="Description" className="form__text input"
            value={task.description} onChange={handleChange} required />
        </div>
        <button className="create__btn" type="submit">Create Task</button>
      </form>
    </div>
  );
}