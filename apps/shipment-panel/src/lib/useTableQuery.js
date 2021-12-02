import { useQuery } from 'react-query'
import { useQueryString } from '@sanlog/hooks'
import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

const useTableQuery = (key, api, extraParams = {}) => {
  const { parse } = qs
  const { search } = useLocation()
  const { params } = useQueryString()

  const searchesParams = useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    let searches = parsed?.searches ?? []
    searches = searches?.length ? { searches } : {}
    return searches
  }, [parse, search])

  const perPageParams = useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    let limit = parsed?.per_page ?? 10
    limit = limit !== 10 ? { limit } : {}
    return limit
  }, [parse, search])

  const result = useQuery(
    [...key, params, perPageParams, searchesParams],
    async () =>
      (
        await api?.index?.({
          params: {
            page: params?.page ?? 1,
            ...extraParams,
            ...perPageParams,
            ...searchesParams,
          },
        })
      )?.data ?? [],
    { keepPreviousData: true }
  )
  return result
}

export default useTableQuery
