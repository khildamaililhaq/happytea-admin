/* eslint-disable react-hooks/exhaustive-deps */
import { useCallback, useEffect, useRef } from 'react'
import { useInfiniteQuery } from 'react-query'

const useFetchInfiniteScroll = (api, queryKey, params) => {
  const fetch = useInfiniteQuery(
    [queryKey, params],
    ({ pageParam = 1 }) => api({ params: { page: pageParam, limit: 10, ...params } }),
    {
      getNextPageParam: (lastPage) => lastPage?.data?.meta?.next_page,
      getPreviousPageParam: (firstPage) => firstPage?.data?.meta?.prev_page,
    }
  )

  const loader = useRef(null)

  const handleObserver = useCallback((entries) => {
    const target = entries[0]
    if (target.isIntersecting) {
      fetch.fetchNextPage()
    }
  }, [])

  useEffect(() => {
    const option = {
      root: document.querySelector('#infiniteScrollArea'),
      rootMargin: '10px',
      threshold: 1,
    }
    const observer = new IntersectionObserver(handleObserver, option)
    if (loader.current) observer.observe(loader.current)
  }, [handleObserver])

  return {
    ...fetch,
    loader,
  }
}

export default useFetchInfiniteScroll
