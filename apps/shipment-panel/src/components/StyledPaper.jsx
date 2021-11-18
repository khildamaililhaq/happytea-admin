import { Paper } from '@mui/material'
import React from 'react'

const sx = {
  boxShadow: '0px 16px 32px -4px rgba(145, 158, 171, 0.24), 0px 0px 2px rgba(145, 158, 171, 0.24)',
  borderRadius: 3,
  p: 0.5,
  width: '100%',
}

const StyledPaper = ({ children }) => {
  return <Paper sx={sx}>{children}</Paper>
}

export default StyledPaper
