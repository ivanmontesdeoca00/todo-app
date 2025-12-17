import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

function TaskInput({ onAdd }) {
  const { t } = useTranslation();
  const [input, setInput] = useState('');

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    onAdd(input.trim());
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-input-form">
      <input 
        type="text" 
        placeholder={t('addTask')} 
        value={input}
        onChange={handleChange}
        className="task-input"
      />
      <button type="submit" className="add-button">{t('addTask')}</button>
    </form>
  );
}

export default TaskInput;