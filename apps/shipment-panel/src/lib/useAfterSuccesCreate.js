import { useEffect } from 'react'
import { useHistory, useRouteMatch } from 'react-router-dom'
import { useSnackbar } from '@sanlog/notistack'
//

function useAfterSuccesCreate(isSuccess, id) {
  const { replace } = useHistory()
  const { path } = useRouteMatch()
  const { enqueueSnackbar } = useSnackbar()

  useEffect(() => {
    if (isSuccess && id) {
      replace(`${path?.split('/')?.reverse?.()?.slice?.(1)?.reverse?.()?.join?.('/')}/${id}`)
      enqueueSnackbar('Berhasil Di Simpan')
    }
  }, [isSuccess, id, path, replace, enqueueSnackbar])
}

export default useAfterSuccesCreate
