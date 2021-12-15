import { useState } from 'react'
import useDebounce from '@lib/useDebounce'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'qs'
import useDeepCompareEffect from 'use-deep-compare-effect'

function useSortQuery(sort) {
  const { replace } = useHistory()
  const { search, pathname } = useLocation()
  const [active_sort, set_active_sort] = useState()
  const debounce = useDebounce(600)
  const { parse, stringify } = qs

  useDeepCompareEffect(() => {
    let parsed = parse(search, { ignoreQueryPrefix: true })
    if (active_sort?.length > 0) {
      const _next_sort = active_sort?.map((_sort) => ({
        key: _sort.id,
        value: _sort.desc ? 'desc' : 'asc',
      }))
      parsed.order = _next_sort
    } else {
      delete parsed.order
    }
    parsed = stringify(parsed, { arrayFormat: 'indices', encodeValuesOnly: true })
    replace(parsed ? `${pathname}?${parsed}` : pathname)
  }, [active_sort, parse, pathname, replace, search, stringify])

  useDeepCompareEffect(() => {
    debounce(sort, set_active_sort)
  }, [sort, debounce])
}

export default useSortQuery
