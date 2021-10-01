import { memo, forwardRef, useEffect, useState } from 'react'
import { Box } from '@mui/material'

const ScrollBox = forwardRef((props, ref) => {
  const { children, component = 'div', sx = {} } = props
  const [randomClassName, setRandomClassName] = useState()

  useEffect(() => {
    setRandomClassName(
      `Scrollbox-root Scrollbox-${Math.round(Math.random() * 1e5)}`
    )
  }, [])

  return (
    <Box
      className={randomClassName}
      component={component}
      ref={ref}
      sx={{
        '&': {
          flex: 1,
          height: '100%',
          overflow: 'auto',
          position: 'relative',
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(134, 44, 58) rgba(0,0,0,0.3)',
        },
        '&::-webkit-scrollbar': {
          width: 6,
          height: 6,
        },
        '&::-webkit-scrollbar-track': {
          boxShadow: 'rgba(0,0,0,0.3)',
        },
        '&::-webkit-scrollbar-thumb': {
          borderRadius: 0,
          backgroundColor: 'rgba(134, 44, 58)',
        },
        ...sx,
      }}
    >
      {children}
    </Box>
  )
})

export default memo(ScrollBox)
