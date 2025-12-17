import StyledPaper from '@components/StyledPaper'
import { Typography } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'

const GenerateQRCode = () => {
  return (
    <Box p={4}>
      <Typography gutterBottom sx={{ fontWeight: 'bold', fontSize: '24px', flex: 1 }}>
        Generate QR Code
      </Typography>
      <StyledPaper
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 4,
          minHeight: 600,
        }}
      >
        {/* {QRValue && <QRCode value={QRValue} />} */}
      </StyledPaper>
    </Box>
  )
}

export default GenerateQRCode
