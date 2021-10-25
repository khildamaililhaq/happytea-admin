//
import { useMemo } from 'react'
import { truck as api } from '@api'
import { useTheme } from '@mui/material'
import useHandleDelete from '@lib/useHandleDelete'
//
import config from './config'

function useData(data) {
  const handleDelete = useHandleDelete(api, `Anda Akan Menghapus ${config.title}`, 'Lanjutkan')
  const theme = useTheme()
  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        is_active_display: datum.is_active ? 'Aktif' : 'Tidak Aktif',
        is_active_color: datum.status ? '#50B313' : theme.palette.primary.main,
        handleDelete: handleDelete(datum?.id),
      })),
    [data, handleDelete, theme.palette.primary.main]
  )
}

export default useData
