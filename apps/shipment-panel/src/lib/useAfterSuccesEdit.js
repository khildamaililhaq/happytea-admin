import { useEffect } from 'react'
import { useSnackbar } from '@sanlog/notistack'
//

function useAfterSuccesEdit(isSuccess, id) {
  const { enqueueSnackbar } = useSnackbar()
  useEffect(() => {
    if (isSuccess && id) {
      enqueueSnackbar('Berhasil Di Simpan', {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'center',
        },
      })
    }
  }, [isSuccess, id, enqueueSnackbar])
}

export default useAfterSuccesEdit
