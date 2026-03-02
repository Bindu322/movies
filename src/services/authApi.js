const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

const postJson = async (path, payload) => {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Cannot reach server. Start backend and try again.')
  }

  const rawText = await response.text()
  let data = {}
  try {
    data = rawText ? JSON.parse(rawText) : {}
  } catch {
    data = {}
  }

  if (!response.ok) {
    const message =
      data?.message ||
      (rawText && rawText.slice(0, 180)) ||
      `Request failed (${response.status})`
    throw new Error(message)
  }

  return data
}

export const registerUser = (payload) => postJson('/auth/register', payload)
export const loginUser = (payload) => postJson('/auth/login', payload)
