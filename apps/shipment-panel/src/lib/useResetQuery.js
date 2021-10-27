import { useQueryClient } from 'react-query'
import useDeepCompareEffect from 'use-deep-compare-effect'

function useResetQuery(isSuccess, key) {
  const queryClient = useQueryClient()

  useDeepCompareEffect(() => {
    if (isSuccess) queryClient.invalidateQueries(key)
  }, [isSuccess, key, queryClient])
}

export default useResetQuery
