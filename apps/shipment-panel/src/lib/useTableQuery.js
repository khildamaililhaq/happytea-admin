import { useQuery } from 'react-query'
import { useQueryString } from '@sanlog/hooks'
import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import qs from 'qs'
import usePerPage from './usePerPage'

const useTableQuery = (key, api, extraParams = {}, options = {}) => {
  const { parse } = qs
  const { search } = useLocation()
  const { params } = useQueryString()
  const perPage = usePerPage()
  let page = parseFloat(params?.page)
  page = typeof page === 'number' ? page : 1

  const searchesParams = useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    let searches = parsed?.searches ?? []
    searches = searches?.length ? { searches } : {}
    return searches
  }, [parse, search])

  const orderParams = useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    let order = parsed?.order ?? []
    order = order?.length ? { order } : {}
    return order
  }, [parse, search])

  const result = useQuery(
    [
      ...key,
      `per_page: ${perPage}`,
      `page: ${page}`,
      `search: ${JSON.stringify(searchesParams)}`,
      `order: ${JSON.stringify(orderParams)}`,
      JSON.stringify(extraParams),
    ],
    async () =>
      (
        await api?.index?.({
          params: {
            ...extraParams,
            page,
            limit: perPage,
            ...orderParams,
            ...searchesParams,
          },
        })
      )?.data ?? [],
    { ...options, keepPreviousData: true }
  )
  return result
}

export default useTableQuery
