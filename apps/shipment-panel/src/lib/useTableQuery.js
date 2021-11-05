import { useQuery } from 'react-query'
import { useQueryString } from '@sanlog/hooks'

const useTableQuery = (key, api, extraParams = {}) => {
  const { params } = useQueryString()

  const result = useQuery(
    [...key, params],
    async () =>
      (
        await api?.index?.({
          params: {
            page: params?.page ?? 1,
            ...extraParams,
          },
        })
      )?.data ?? [],
    { keepPreviousData: true }
  )
  return result
}

export default useTableQuery
