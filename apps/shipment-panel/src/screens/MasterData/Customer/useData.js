import { useMemo } from 'react'
import { customer as api } from '@api'
import { useTheme } from '@mui/material'
import useDestroyHandler from '@lib/useDestroyHandler'
import useResetQuery from '@lib/useResetQuery'
import config from './config'

function useData(data) {
  const { handler: handleDestroy, isSuccess } = useDestroyHandler(
    api?.destroy,
    `Anda Akan Menghapus ${config.title}`
  )

  useResetQuery(isSuccess, [config.name, 'list'])

  const theme = useTheme()

  return useMemo(
    () =>
      (data ?? [])?.map?.((datum) => ({
        ...datum,
        status_display: datum?.status ? 'Aktif' : 'Tidak Aktif',
        status_color: datum?.status ? '#50B313' : theme.palette.primary.main,
        is_active_display: datum?.status ? 'Aktif' : 'Tidak Aktif',
        is_active_color: datum?.status ? '#50B313' : theme.palette.primary.main,
        handleDestroy: handleDestroy(datum?.id),
      })),
    [data, handleDestroy, theme.palette.primary.main]
  )
}

export default useData
