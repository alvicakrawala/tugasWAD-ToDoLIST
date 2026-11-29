import React from 'react';
function TodoForm({ onTambah }) {
  const [teks, setTeks] = React.useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!teks.trim()) return;

    onTambah(teks);
    setTeks('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Apa yang ingin kamu kerjakan?"
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
      />

      <button type="submit">Tambah</button>
    </form>
  );
}

export default TodoForm;
