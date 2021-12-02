import { useMemo, useState, useEffect } from 'react'
import useDebounce from '@lib/useDebounce'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'qs'

function useSearch(search_key) {
  const { replace } = useHistory()
  const { search, pathname } = useLocation()
  const debounce = useDebounce(600)
  const { parse, stringify } = qs
  const [query_string, set_query_string] = useState('')

  const initial_input_value = useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    let searches = parsed?.searches ?? []
    searches = searches?.map?.(({ key, value }) => [key, value]) ?? []
    searches = Object.fromEntries(searches)
    return searches?.[search_key] ?? ''
  }, [parse, search, search_key])

  const [input_value, set_input_value] = useState(initial_input_value)

  useEffect(() => {
    if (search_key) {
      let parsed = parse(search, { ignoreQueryPrefix: true })
      let searches = parsed?.searches ?? []
      searches = searches?.map?.(({ key, value }) => [key, value]) ?? []
      searches = Object.fromEntries(searches)
      if (query_string.length > 0 && searches[search_key] !== query_string) {
        searches[search_key] = query_string
        delete parsed.page
      }
      if (!query_string) delete searches[search_key]
      searches = Object.entries(searches)
      searches = searches?.map?.(([key, value]) => ({ key, value })) ?? []
      parsed.searches = searches
      parsed = stringify(parsed, { arrayFormat: 'indices', encodeValuesOnly: true })
      replace(parsed ? `${pathname}?${parsed}` : pathname)
    }
  }, [parse, pathname, query_string, replace, search, search_key, stringify])

  useEffect(() => {
    debounce(input_value, set_query_string)
  }, [debounce, input_value])

  const handleChange = useMemo(
    () => (e) => {
      set_input_value(e?.target?.value ?? '')
    },
    []
  )

  const handleClear = useMemo(
    () => () => {
      set_input_value('')
    },
    []
  )

  return { handleChange, handleClear, input_value }
}

export default useSearch
