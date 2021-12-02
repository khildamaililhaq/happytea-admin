import { useMemo } from 'react'
import qs from 'qs'
import { useLocation } from 'react-router-dom'

function usePerPage() {
  const { parse } = qs
  const { search } = useLocation()
  return useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    const limit = parsed?.per_page ?? 10
    return limit
  }, [parse, search])
}

export default usePerPage
