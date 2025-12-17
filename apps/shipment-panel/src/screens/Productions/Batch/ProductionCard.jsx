import * as React from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'


export default function OutlinedCard({ data }) {
  return (
    <Box sx={{ minWidth: 240 }}>
      <Card>
        <CardContent>
          <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
            Detail Rencana Produksi
          </Typography>
          <Typography variant="h5" component="div">
            {data?.name}
          </Typography>
          <Typography>Jumlah Kebutuhan : {data?.qty} PCS</Typography>
          <Typography>Jumlah Terpenuhi : {data?.fulfilled} PCS</Typography>
          <Typography>Rencana Produksi : {data?.need} PCS</Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
