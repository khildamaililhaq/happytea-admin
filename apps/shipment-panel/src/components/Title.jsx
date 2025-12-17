import { Typography } from '@mui/material'
import React from 'react'

const Title = ({ title }) => {
  return (
    <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }} gutterBottom>
      {title}
    </Typography>
  )
}

export default Title
