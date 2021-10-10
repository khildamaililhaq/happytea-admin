/* eslint-disable no-unused-vars */

import { useMemo } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { useDiaApiConfirm } from '@sanlog/dialog'

const useHandleDelete = (api, title, subTitle) => {
  const confirm = useDiaApiConfirm()
  const { mutateAsync } = useMutation(async (id) => api?.destroy?.(id))
  const client = useQueryClient()

  const handleDelete = useMemo(
    () => (id) =>
      confirm(
        title,
        subTitle,
        async () => {
          let result
          try {
            result = await mutateAsync(id)
          } catch (e) {
            result = e
          }
          return result
        },
        ({ status }) => {
          const generic = {
            failed: true,
            success: false,
            message: 'Terjadi Kesalahan',
          }
          const val =
            {
              404: { failed: true, subTitle: 'Tidak Ditemukan' },
              200: { success: true, subTitle: 'Berhasil' },
            }[status] ?? generic
          return val
        }
      ),
    [confirm, mutateAsync, subTitle, title]
  )

  return handleDelete
}

export default useHandleDelete
