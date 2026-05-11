const REGISTRY_KEY = "einvitation_clients"
const DATA_PREFIX = "einvitation_data"

export function getClients() {
  try {
    return JSON.parse(localStorage.getItem(REGISTRY_KEY) || "[]")
  } catch {
    return []
  }
}

export function addClient({ id, displayName }) {
  if (!id || !/^[a-z0-9-]+$/.test(id)) {
    throw new Error("Client ID must be lowercase letters, numbers, and hyphens only.")
  }
  const clients = getClients()
  if (clients.find((c) => c.id === id)) {
    throw new Error(`A client with ID "${id}" already exists.`)
  }
  clients.push({ id, displayName: displayName || id })
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(clients))
}

export function deleteClient(id) {
  const clients = getClients().filter((c) => c.id !== id)
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(clients))
  localStorage.removeItem(`${DATA_PREFIX}_${id}`)
}

export function migrateIfNeeded() {
  if (localStorage.getItem(REGISTRY_KEY) !== null) return

  const existing = localStorage.getItem(DATA_PREFIX)
  if (existing) {
    localStorage.setItem(`${DATA_PREFIX}_default`, existing)
    localStorage.setItem(
      REGISTRY_KEY,
      JSON.stringify([{ id: "default", displayName: "Default Client" }])
    )
  } else {
    localStorage.setItem(REGISTRY_KEY, JSON.stringify([]))
  }
}
