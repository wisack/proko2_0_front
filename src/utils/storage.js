/* eslint-disable import/no-anonymous-default-export */
import jwt from 'jsonwebtoken'
const storageKey = 'käyttäjä'

const saveUser = (user) => {
  if (user) {
    localStorage.setItem(storageKey, JSON.stringify(user))
  }
}

const loadUser = () => {
  const item = localStorage.getItem(storageKey)
  try {
    const user = JSON.parse(item)
    return user
  } catch (error) {
    logoutUser()
    return null
  }
}

const tokenTime = () => {
  const user = loadUser()
  const token = user?.token

  const time = getTokenExpTime(token)
  return time
}
const logoutUser = () => {
  localStorage.removeItem(storageKey)
}

export const getTokenExpTime = (token) => {
  try {
      const decoded = jwt.decode(token)
      const now = Math.floor(Date.now() / 1000)
      const exp = decoded?.exp
      if (exp && exp > now) {
          const timeLeft = exp - now
          return timeLeft
      } else {
          return 0
      }
  } catch (error) {
      return 0
  }
}




export default {
  saveUser,
  loadUser,
  logoutUser,
  tokenTime,
}
