import { useEffect, useState } from 'react'
import { loadCompanies } from '../data/loadCompanies.js'

export function useCompanies() {
  const [state, setState] = useState({ companies: [], loading: true, error: null })

  useEffect(() => {
    loadCompanies()
      .then((companies) => setState({ companies, loading: false, error: null }))
      .catch((error) => setState({ companies: [], loading: false, error: error.message }))
  }, [])

  return state
}
