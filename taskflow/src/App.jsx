import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import './App.css';

function App() {
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks');

  return savedTasks ? JSON.parse(savedTasks) : [];
});
  const [filter, setFilter] = useState('all');
useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}, [tasks]);
  // Menambahkan kegiatan
  function tambahTask(teks) {
    const newTask = {
      id: Date.now(),
      teks: teks,
      selesai: false
    };

    setTasks((prev) => [...prev, newTask]);
  }

  // Menandai kegiatan selesai
  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, selesai: !task.selesai }
          : task
      )
    );
  }

  // Mengedit kegiatan
  function editTask(id, teksBaru) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, teks: teksBaru }
          : task
      )
    );
  }

  // Menghapus kegiatan
  function hapusTask(id) {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  }

const filteredTasks = tasks.filter((task) => {
  if (filter === 'active') return !task.selesai;
  if (filter === 'completed') return task.selesai;

  return true;
});

return (
  <div className="app-container">
    <header className="app-header">
      <h1>TaskFlow.</h1>
      <p>Organize your tasks, one step at a time.</p>
    </header>

    <TodoForm onTambah={tambahTask} />

    <FilterBar
      filter={filter}
      onChange={setFilter}
    />

    <p>Total kegiatan: {tasks.length}</p>

    <TodoList
      tasks={filteredTasks}
      onToggle={toggleTask}
      onEdit={editTask}
      onDelete={hapusTask}
    />
  </div>
);
}

export default App;
