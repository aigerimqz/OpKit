import { useState } from 'react';
import { getCurrentUser } from '../services/authService';
import CreateTaskForm from '../components/CreateTaskForm';
import TaskList from '../components/TaskList';
import './Home.css';

export default function Home() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const currentUser = getCurrentUser();

  function onTaskCreated() {
    setShowCreateForm(false);
    setReloadKey((k) => k + 1);
  }

  return (
    <div className="container">
      {currentUser && (
        <div className="home__block">
          <h1 className="home__tittle">Welcome {currentUser.email}!</h1>
          <p className="home__text">Here you can create own tasks</p>
          <button className="create__btn" onClick={() => setShowCreateForm(!showCreateForm)}>
            {showCreateForm ? 'Close' : 'Create Task'}
          </button>

          {showCreateForm && <CreateTaskForm onTaskCreated={onTaskCreated} />}

          <div className="tasks">
            <TaskList reloadKey={reloadKey} />
          </div>
        </div>
      )}
    </div>
  );
}