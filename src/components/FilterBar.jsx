function FilterBar({ filter, onChange }) {
  return (
    <div>
      <button
        onClick={() => onChange('all')}
        disabled={filter === 'all'}
      >
        Semua
      </button>

      <button
        onClick={() => onChange('active')}
        disabled={filter === 'active'}
      >
        Aktif
      </button>

      <button
        onClick={() => onChange('completed')}
        disabled={filter === 'completed'}
      >
        Selesai
      </button>
    </div>
  );
}

export default FilterBar;
