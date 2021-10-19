import { useMemo } from 'react'
import { truck as api } from '@api'
import { useTheme } from '@mui/material'
import useHandleDelete from '@lib/useHandleDelete'

function useData(data) {
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Rute / Perjalanan', 'Lanjutkan')
  const theme = useTheme()
  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        status_display: datum.status ? 'Ready' : 'Not Ready',
        status_color: datum.status ? '#50B313' : theme.palette.primary.main,
        handleDelete: handleDelete(datum?.id),
      })),
    [data, handleDelete, theme.palette.primary.main]
  )
}

export default useData
