/* eslint-disable no-unused-vars */
import { useMemo } from 'react'
import { useTheme } from '@mui/material'
import { driver as api } from '@api'
import useHandleDelete from '@lib/useHandleDelete'

function useData(data) {
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Driver', 'Lanjutkan')
  const theme = useTheme()
  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        status_display: datum.status ? 'Ready' : 'Not Ready',
        status_color: datum.status ? '#50B313' : theme.palette.primary.main,
        handleDelete: handleDelete(datum?.id),
      })),
    [data, theme, handleDelete]
  )
}

export default useData
