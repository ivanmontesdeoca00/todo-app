import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    onEdit(task.id, editText, editPriority);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  const priorityClass = {
    baja: 'priority-baja',
    media: 'priority-media',
    alta: 'priority-alta'
  }[task.priority];

  return (
    <motion.div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      className={`task-item ${priorityClass} ${task.completed ? 'completed' : ''}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-input"
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            className="edit-select"
          >
            <option value="baja">{t('low')}</option>
            <option value="media">{t('medium')}</option>
            <option value="alta">{t('high')}</option>
          </select>
          <button onClick={handleSave} className="save-button">{t('save')}</button>
          <button onClick={handleCancel} className="cancel-button">{t('cancel')}</button>
        </div>
      ) : (
        <div className="view-mode">
          <div className="task-content" {...listeners}>  {/* Drag solo en el contenido de texto */}
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}  // Llama directamente sin listeners
              className="checkbox"
            />
            <span className="task-text">{task.text}</span>
          </div>
          <div className="actions">
            <button onClick={() => setIsEditing(true)} className="edit-button">{t('edit')}</button>
            <button 
              onClick={() => onDelete(task.id)} 
              className="delete-button" 
              aria-label={t('delete')}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default TaskItem;