import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTask, updateTask } from '../services/taskService';
import type { Task } from '../models';
import './UpdateTask.css';

export default function UpdateTask() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getTask(id)
      .then((data) => setTask(data))
      .catch((err) => console.error('Error loading task', err))
      .finally(() => setIsLoading(false));
  }, [id]);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    if (!task) return;
    setTask({ ...task, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!id || !task) return;
    updateTask(id, task)
      .then(() => navigate('/'))
      .catch((err) => console.error('Error updating task', err));
  }

  if (isLoading) return null;
  if (!task) return <p>Task not found</p>;

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <div className="form__group">
          <input type="text" name="title" className="form__input input"
            value={task.title} onChange={handleChange} required />
        </div>
        <div className="form__group">
          <textarea name="description" className="form__text input"
            value={task.description} onChange={handleChange} required />
        </div>
        <div className="form__group">
          <select name="status" className="type__select" value={task.status} onChange={handleChange}>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
        </div>
        <button className="create__btn" type="submit">Save Task</button>
      </form>
    </div>
  );
}