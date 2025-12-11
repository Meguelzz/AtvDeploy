export default function Navbar({ current, onNavigate }) {
  const items = [
    { key: 'home', label: 'Home' },
    { key: 'videos', label: 'Vídeos' },
    { key: 'users', label: 'Usuários' },
    { key: 'photos', label: 'Fotos' },
  ]
  return (
    <nav style={{ display: 'flex', gap: 12, padding: 16, borderBottom: '1px solid var(--border)', background: 'var(--card-bg)' }}>
      {items.map((it) => (
        <button
          key={it.key}
          onClick={() => onNavigate(it.key)}
          style={{
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid var(--border)',
            background: current === it.key ? 'var(--primary)' : 'var(--card-bg)',
            color: current === it.key ? '#fff' : 'var(--color-text)',
            cursor: 'pointer',
          }}
        >
          {it.label}
        </button>
      ))}
    </nav>
  )
}
