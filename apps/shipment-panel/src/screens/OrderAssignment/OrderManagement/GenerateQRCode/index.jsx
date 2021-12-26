import StyledPaper from '@components/StyledPaper'
import { Typography } from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import QRCode from 'react-qr-code'
import { useQuery } from 'react-query'
import { truckMonitoring as monitoringApi } from '@api'

const REFRESH_INTERVAL = 10000 // 60000

const GenerateQRCode = () => {
  const [QRValue, setQRValue] = useState(null)
  useQuery('getQRCode', () => monitoringApi.generateQr(), {
    refetchInterval: REFRESH_INTERVAL,
    onSuccess: (res) => {
      const { status, data } = res

      if (status === 200) {
        setQRValue(data?.token)
      }
    },
  })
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
        {QRValue && <QRCode value={QRValue} />}
      </StyledPaper>
    </Box>
  )
}

export default GenerateQRCode
