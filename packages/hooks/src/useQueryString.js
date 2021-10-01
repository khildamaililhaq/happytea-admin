/* eslint-disable no-unused-vars */
/* eslint-disable no-console */
import { useLocation, useHistory } from 'react-router-dom'
import { useCallback, useMemo } from 'react'
import qs from 'qs'

const defaultConfig = {
  key: {
    orderBy: 'order_by',
    sortBy: 'sort_by',
    page: 'page',
    perPage: 'per_page',
    tab: 'tab',
  },
  defaultValue: {
    perPage: '10',
    page: '1',
  },
  pageReset: {
    tab: true,
    perPage: true,
  },
  parse: {
    ignoreQueryPrefix: true,
  },
  stringify: {
    arrayFormat: 'brackets',
    encodeValuesOnly: true,
    format: 'RFC1738',
  },
}

function useQueryString(config = {}) {
  //
  const queryConfig = useMemo(() => {
    return Object.entries(defaultConfig).reduce((prev, [key, value]) => {
      return {
        ...prev,
        [key]: { ...value, ...config[key] },
      }
    }, {})
  }, [config])

  const { search, pathname } = useLocation()

  const { push } = useHistory()

  const flipKey = useMemo(() => {
    const { key } = queryConfig
    return Object.entries(key).reduce(
      (prev, [k, v]) => ({ ...prev, [v]: k }),
      {}
    )
  }, [queryConfig])

  const parse = useCallback(
    (value) => {
      const { parse: parseConfig } = queryConfig
      return qs.parse(value, parseConfig)
    },
    [queryConfig]
  )

  const stringify = useCallback(
    (value) => {
      const { stringify: stringifyConfig } = queryConfig
      return qs.stringify(value, stringifyConfig)
    },
    [queryConfig]
  )

  const queryParams = useMemo(() => {
    const { defaultValue } = queryConfig
    const searchValue = Object.entries(parse(search)).reduce(
      (prev, [key, value]) => ({
        ...prev,
        [flipKey[key] || key]: value,
      }),
      {}
    )
    return {
      ...defaultValue,
      ...searchValue,
    }
  }, [search, parse, flipKey, queryConfig])

  const applyQueryParams = useCallback(
    (object) => {
      const { defaultValue, key: queryKey, alwaysVisible } = queryConfig
      const nextObject = { ...defaultValue, ...object }
      const nextString = `?${stringify(nextObject)}`
      const prevObject = { ...defaultValue, ...queryParams }
      const prevString = `?${stringify(prevObject)}`
      if (nextString !== prevString) {
        const newParams = Object.entries(nextObject).reduce(
          (prev, [key, val]) => {
            return {
              ...prev,
              ...(defaultValue[key] === val
                ? {}
                : { [queryKey[key] || key]: val }),
            }
          },
          {}
        )
        push(`?${stringify(newParams)}`)
      }
    },
    [stringify, push, queryParams, queryConfig]
  )

  const setOrderBy = useCallback(
    (orderBy) => {
      const next = { ...queryParams, orderBy }
      applyQueryParams(next)
    },
    [queryParams, applyQueryParams]
  )

  const setSortBy = useCallback(
    (sortBy) => {
      const next = { ...queryParams, sortBy }
      applyQueryParams(next)
    },
    [queryParams, applyQueryParams]
  )

  const setPage = useCallback(
    (page) => {
      const next = { ...queryParams, page }
      applyQueryParams(next)
    },
    [queryParams, applyQueryParams]
  )

  const setTab = useCallback(
    (tab) => {
      let next = { ...queryParams, tab }
      if (queryConfig.pageReset.tab) {
        next = { ...next, page: '1' }
      }
      applyQueryParams(next)
    },
    [queryParams, applyQueryParams, queryConfig]
  )

  const setPerPage = useCallback(
    (perPage) => {
      let next = { ...queryParams, perPage }
      if (queryConfig.pageReset.perPage) {
        next = { ...next, page: '1' }
      }
      applyQueryParams(next)
    },
    [queryParams, applyQueryParams, queryConfig]
  )

  const setQuery = useCallback(
    (key, value) => {
      const next = { ...queryParams, [key]: value }
      applyQueryParams(next)
    },
    [queryParams, applyQueryParams]
  )

  const setQueries = useCallback(
    (filters) => {
      const next = { ...queryParams, ...filters, page: '1' }
      applyQueryParams(next)
    },
    [queryParams, applyQueryParams]
  )

  const reset = useCallback(
    (params = {}) => {
      applyQueryParams(params)
    },
    [applyQueryParams]
  )

  const lastPathName = useMemo(() => {
    let segment = pathname.split('/')
    segment = segment[segment.length - 1]
    return segment
  }, [pathname])

  const firstPathName = useMemo(() => pathname.split('/')[0], [pathname])

  return {
    params: queryParams,
    setPage,
    setPerPage,
    setOrderBy,
    setSortBy,
    setTab,
    setQuery,
    setQueries,
    reset,
    parse,
    stringify,
    search,
    queryConfig,
    pathname,
    lastPathName,
    firstPathName,
  }
}

export default useQueryString
