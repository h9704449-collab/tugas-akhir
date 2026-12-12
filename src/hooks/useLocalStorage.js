import { useEffect, useState } from 'react'

function readStoredValue(key, initialValue, isValid) {
  let storedValue

  try {
    storedValue = window.localStorage.getItem(key)
  } catch (error) {
    console.warn(`Tidak dapat membaca localStorage "${key}".`, error)
    return initialValue
  }

  if (storedValue === null) {
    return initialValue
  }

  try {
    const parsedValue = JSON.parse(storedValue)

    if (isValid(parsedValue)) {
      return parsedValue
    }

    console.warn(`Data localStorage "${key}" tidak valid; memakai data awal.`)
  } catch (error) {
    console.warn(`Data localStorage "${key}" rusak; memakai data awal.`, error)
  }

  return initialValue
}

export function useLocalStorage(key, initialValue, isValid) {
  const [value, setValue] = useState(() =>
    readStoredValue(key, initialValue, isValid),
  )

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
