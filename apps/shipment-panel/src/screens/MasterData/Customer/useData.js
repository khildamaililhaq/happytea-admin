import { useMemo } from 'react'
import { customer as api } from '@api'
import { useTheme } from '@mui/material'
import useHandleDelete from '@lib/useHandleDelete'

function useData(data) {
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Customer', 'Lanjutkan')
  const theme = useTheme()
  return useMemo(
    () =>
      (data ?? [])?.map?.((datum) => ({
        ...datum,
        status_display: datum?.status ? 'Aktif' : 'Tidak Aktif',
        status_color: datum?.status ? '#50B313' : theme.palette.primary.main,
        is_active_display: datum?.status ? 'Aktif' : 'Tidak Aktif',
        is_active_color: datum?.status ? '#50B313' : theme.palette.primary.main,
        handleDelete: handleDelete(datum?.id),
      })),
    [data, handleDelete, theme.palette.primary.main]
  )
}

export default useData
