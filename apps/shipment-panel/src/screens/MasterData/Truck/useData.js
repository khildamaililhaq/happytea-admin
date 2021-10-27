//
import { useMemo } from 'react'
import { truck as api } from '@api'
import { useTheme } from '@mui/material'
import useDestroyHandler from '@lib/useDestroyHandler'
import useResetQuery from '@lib/useResetQuery'
import config from './config'

function useData(data) {
  const theme = useTheme()

  const { handler: handleDestroy, isSuccess } = useDestroyHandler(
    api?.destroy,
    `Anda Akan Menghapus ${config.title}`
  )

  useResetQuery(isSuccess, [config.name, 'list'])

  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        is_active_display: datum?.is_active ? 'Aktif' : 'Tidak Aktif',
        is_active_color: datum?.status ? '#50B313' : theme?.palette?.primary?.main,
        handleDestroy: handleDestroy(datum?.id),
      })),
    [data, handleDestroy, theme.palette.primary.main]
  )
}

export default useData
