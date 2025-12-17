import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import TaskFilters from './components/TaskFilters';

function App() {
  const { t, i18n } = useTranslation();
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    console.log('Loaded tasks from localStorage:', saved);
    return saved ? JSON.parse(saved) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('todas');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    console.log('Saving tasks to localStorage:', tasks);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskText) => {
    if (tasks.length >= 50) {
      alert(t('maxTasks') || 'Has alcanzado el límite máximo de 50 tareas.');
      return;
    }
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      priority: 'media'
    };
    setTasks([...tasks, newTask]);
  };

  const toggleComplete = (id) => {
    console.log('Toggling complete for task:', id);
    setTasks(prevTasks => {
      const updatedTasks = prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      );
      console.log('Updated tasks after toggle:', updatedTasks);
      return updatedTasks;
    });
  };

  const deleteTask = (id) => {
    console.log('Deleting task:', id);
    setTasks(prevTasks => {
      const updatedTasks = prevTasks.filter(task => task.id !== id);
      console.log('Updated tasks after delete:', updatedTasks);
      return updatedTasks;
    });
  };

  const editTask = (id, newText, newPriority) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText, priority: newPriority } : task
    ));
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setTasks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = 
      filter === 'todas' || 
      (filter === 'completadas' && task.completed) || 
      (filter === 'pendientes' && !task.completed);
    console.log('Filtering task:', task.text, 'completed:', task.completed, 'matchesSearch:', matchesSearch, 'matchesFilter:', matchesFilter);
    return matchesSearch && matchesFilter;
  });

  console.log('Filtered tasks:', filteredTasks);
  console.log('Current filter:', filter);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <motion.div 
        className="app-container"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <header>
          <h1>{t('title')}</h1>
          <div className="header-controls">
            <select onChange={(e) => changeLanguage(e.target.value)} value={i18n.language} className="language-select">
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="pt">Português</option>
            </select>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="theme-toggle">
              {isDarkMode ? t('lightMode') : t('darkMode')}
            </button>
          </div>
        </header>
        <TaskInput onAdd={addTask} />
        <TaskFilters 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          filter={filter} 
          setFilter={setFilter} 
        />
        <TaskList tasks={filteredTasks} onToggle={toggleComplete} onDelete={deleteTask} onEdit={editTask} />
        <footer>{tasks.filter(t => !t.completed).length} {t('pendingTasks')}</footer>
      </motion.div>
    </DndContext>
  );
}

export default App;