import { useState } from 'react';

function TodoItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [teks, setTeks] = useState(task.teks);

  function handleSave() {
    if (!teks.trim()) return;

    onEdit(task.id, teks);
    setIsEditing(false);
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={task.selesai}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <>
          <input
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
          />

          <button onClick={handleSave}>Simpan</button>
          <button onClick={() => {
            setTeks(task.teks);
            setIsEditing(false);
          }}>
            Batal
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: task.selesai
                ? 'line-through'
                : 'none'
            }}
          >
            {task.teks}
          </span>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button onClick={() => onDelete(task.id)}>
            Hapus
          </button>
        </>
      )}
    </li>
  );
}

export default TodoItem;
