import { useMemo } from 'react'
import qs from 'qs'
import { useLocation } from 'react-router-dom'

const perPageOptions = [10, 20, 50]

function usePerPage() {
  const { parse } = qs
  const { search } = useLocation()
  return useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    let per_page = parseFloat(parsed?.per_page)
    per_page = typeof per_page === 'number' && perPageOptions.includes(per_page) ? per_page : 10
    return per_page
  }, [parse, search])
}

export default usePerPage
