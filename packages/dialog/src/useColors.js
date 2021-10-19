import { useMemo } from 'react'
import { useTheme } from '@mui/material/styles'

function useColors() {
  //
  const theme = useTheme()
  const colors = useMemo(
    () => ({
      error: theme.palette.error.light,
      warning: theme.palette.warning.light,
      info: theme.palette.info.light,
      success: theme.palette.success.light,
    }),
    [theme]
  )
  return {
    ...colors,
  }
}

export default useColors
