function ServiceIcon({ type }) {
  if (type === 'logistics') return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 9h16v13H3zM19 14h5l5 5v3H19zM8 26a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM24 26a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>
  if (type === 'materials') return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="m16 3 11 6-11 6L5 9l11-6Zm-11 9 11 6 11-6v11l-11 6-11-6V12Z"/></svg>
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 26h22M8 22V12h5v10M14 22V7h5v15M20 22v-7h5v7M6 8l6-4 5 2 9-4"/></svg>
}
export default ServiceIcon
