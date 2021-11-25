import { Paper } from '@mui/material'
import React, { memo } from 'react'

const defaultSx = {
  boxShadow: '0px 16px 32px -4px rgba(145, 158, 171, 0.24), 0px 0px 2px rgba(145, 158, 171, 0.24)',
  borderRadius: 3,
  p: 0.5,
  width: '100%',
}

const StyledPaper = ({ children, sx, ...props }) => {
  return (
    <Paper sx={{ ...defaultSx, ...sx }} {...props}>
      {children}
    </Paper>
  )
}

export default memo(StyledPaper)
