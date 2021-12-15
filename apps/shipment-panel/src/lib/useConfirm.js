/* eslint-disable prefer-destructuring */
import { useMemo } from 'react'
import { useDia } from '@sanlog/dialog'
import { useTheme } from '@mui/material'

function useConfirm(title, mutateAsync) {
  const dia = useDia()
  const theme = useTheme()
  const { fire, close, delay } = dia

  const error = theme?.palette?.error?.main
  const warning = theme?.palette?.warning?.main
  const success = theme?.palette?.success?.main

  const confirm = useMemo(
    () => (id) => async (values) => {
      const questionResult = await fire({
        title,
        subTitle: 'Lanjutkan ?',
        icon: 'question',
        showConfirm: true,
        showDeny: true,
        confirmColor: success,
        denyColor: warning,
      })

      if (questionResult?.confirmed) {
        try {
          fire({
            icon: 'info',
            title: 'Harap Menunggu',
            subTitle: 'dalam proses ...',
            showConfirm: false,
            showDeny: false,
          })
          await mutateAsync({ id, values })
          await fire({
            title: 'Berhasil',
            subTitle: 'Perubahan Berhasil Di Simpan',
            icon: 'success',
            confirmText: 'OK',
            confirmColor: success,
            showConfirm: true,
            showDeny: false,
          })
        } catch (e) {
          delay()
          let errorMessage = 'Data Yang Anda Masukan Salah'
          try {
            errorMessage = e?.response?.data?.errors
            errorMessage = Object.values(errorMessage)[0]
          } catch (_e) {
            //
            errorMessage = 'Data Yang Anda Masukan Salah'
          }
          const subTitle =
            {
              422: errorMessage,
              404: 'Data Tidak Ditemukan',
              500: 'Silahkan Hubungi Admin',
            }?.[e?.response?.status] ?? 'Silahkan Hubungi Admin'
          await fire({
            title:
              { 422: 'Mohon Periksa Data Yang Anda Masukan', 404: 'Mohon Maaf' }?.[
                e?.response?.status
              ] ?? 'Terjadi Kesalahan Sistem',
            subTitle,
            icon: 'error',
            confirmText: 'OK',
            confirmColor: error,
            showConfirm: true,
            showDeny: false,
          })
        }
      }
      close()
    },
    [fire, title, success, warning, close, mutateAsync, delay, error]
  )
  return confirm
}

export default useConfirm
