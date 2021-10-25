import { useEffect } from 'react'
import { useHistory, useRouteMatch } from 'react-router-dom'
//

function useAfterSuccesCreate(isSuccess, id) {
  const { replace } = useHistory()
  const { path } = useRouteMatch()

  useEffect(() => {
    if (isSuccess && id) {
      replace(`${path?.split('/')?.reverse?.()?.slice?.(1)?.reverse?.()?.join?.('/')}/${id}`)
    }
  }, [isSuccess, id, path, replace])
}

export default useAfterSuccesCreate
