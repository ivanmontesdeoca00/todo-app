import React from 'react';
import { useTranslation } from 'react-i18next';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  const { t } = useTranslation();

  return (
    <SortableContext items={tasks.map(task => task.id)} strategy={verticalListSortingStrategy}>
      <motion.div className="task-list" layout>
        {tasks.length === 0 ? (
          <motion.p 
            className="empty-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {t('noTasks')}
          </motion.p>
        ) : (
          tasks.map((task) => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={() => onToggle(task.id)} 
              onDelete={() => onDelete(task.id)} 
              onEdit={onEdit} 
            />
          ))
        )}
      </motion.div>
    </SortableContext>
  );
}

export default TaskList;