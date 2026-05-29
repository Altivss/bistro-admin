export const formatDate = (value, options) => {
  if (value === null || value === undefined) return '—'

  // Accept either Date, ISO string, or epoch.
  const date = value instanceof Date ? value : new Date(value)

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleDateString(undefined, options)
}

export const formatDateTime = (value, options) => {
  if (value === null || value === undefined) return '—'

  const date = value instanceof Date ? value : new Date(value)

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleString(undefined, options)
}

