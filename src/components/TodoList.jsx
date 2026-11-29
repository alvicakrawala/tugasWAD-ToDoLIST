import TodoItem from './TodoItem';

function TodoList({ tasks, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p>Belum ada kegiatan.</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
