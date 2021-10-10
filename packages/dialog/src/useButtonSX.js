/* eslint-disable no-unused-vars */
import { useMemo } from 'react'
import { darken } from '@mui/material/styles'

function useButtonSX() {
  return useMemo(
    () => (color) => {
      const style = {
        '&': {
          fontSize: 18,
          fontWeight: 400,
          textTransform: 'capitalize',
          borderRadius: 2,
          width: 100,
          textShadow: '1px 1px 1px rgba(0, 0, 0, 0.3)',
          backgroundColor: color,
          '&.Mui-disabled': {
            textShadow: 'none',
          },
          '&:hover': {
            backgroundColor: darken(color, 0.2),
          },
        },
      }

      return style
    },
    []
  )
}

export default useButtonSX
