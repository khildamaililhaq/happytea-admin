/* eslint-disable no-unused-vars */
import { useMemo } from 'react'
import useDia from './useDia'

function useDiaApiConfirm() {
  const dia = useDia()
  const { fire, colors, close, delay } = dia

  return useMemo(
    () => (title, subTitle, apiFn, resultMap) => {
      return async () => {
        let result = await fire({
          title: title ?? null,
          subTitle: subTitle ?? null,
          icon: 'question',
          confirmText: 'Ya',
          confirmColor: colors.success,
          denyColor: colors.warning,
          showDeny: true,
          afterConfirm: async () => {
            fire({
              icon: 'info',
              title: 'Harap Menunggu',
              subTitle: 'dalam proses ...',
            })
            const value = await apiFn()
            return value
          },
        })

        if (!result?.dismiss && !result?.denied && !result?.confirmed && resultMap)
          result = resultMap(result)

        if (result?.success) {
          result = await fire({
            title: result?.title ?? 'Berhasil',
            subTitle: result?.subTitle ?? null,
            icon: 'success',
            confirmText: result?.confirmText ?? 'OK',
            showConfirm: true,
            showDeny: false,
            confirmColor: colors.success,
          })
          close()
        }

        if (result?.failed) {
          result = await fire({
            title: result?.title ?? 'Terjadi Kesalahan',
            subTitle: result?.subTitle ?? null,
            icon: 'error',
            confirmText: result?.confirmText ?? 'OK',
            showConfirm: true,
            showDeny: false,
            confirmColor: colors.error,
          })
          close()
        }

        if (!resultMap) {
          result = await fire({
            title: null,
            subTitle: null,
            icon: null,
            confirmText: 'Tutup',
            showConfirm: true,
            showDeny: false,
            confirmColor: colors.info,
          })
          close()
        }
        if (result?.dismiss || result?.denied || result?.confirmed) {
          close()
        }
      }
    },
    [colors, close, fire]
  )
}

export default useDiaApiConfirm
