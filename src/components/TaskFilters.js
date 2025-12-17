import React from 'react';
import { useTranslation } from 'react-i18next';

function TaskFilters({ searchTerm, setSearchTerm, filter, setFilter }) {
  const { t } = useTranslation();

  return (
    <div className="task-filters">
      <input
        type="text"
        placeholder={t('search')}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <div className="filter-buttons">
        <button 
          className={filter === 'todas' ? 'active' : ''} 
          onClick={() => setFilter('todas')}
        >
          {t('all')}
        </button>
        <button 
          className={filter === 'pendientes' ? 'active' : ''} 
          onClick={() => setFilter('pendientes')}
        >
          {t('pending')}
        </button>
        <button 
          className={filter === 'completadas' ? 'active' : ''} 
          onClick={() => setFilter('completadas')}
        >
          {t('completed')}
        </button>
      </div>
    </div>
  );
}

export default TaskFilters;