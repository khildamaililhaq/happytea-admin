import * as React from 'react'
import { CardContent, Card, Typography, Box, Stack } from '@mui/material'

const style = {
  box: {
    minWidth: 240,
  },
  card: {
    borderRadius: 2,
    border: 2,
    borderColor: '#1A5653',
    boxShadow: 2,
    py: 2,
    backgroundColor: '#08313A',
    textColor: 'white',
  },
}
export default function OutlinedCard({ data }) {
  return (
    <Box sx={style.box}>
      <Card sx={style.card} variant="outlined" component={Stack}>
        <CardContent sx={{ color: 'white' }}>
          <Typography variant="h5" component="div">
            {data?.name}
          </Typography>
        </CardContent>
        <CardContent sx={{ color: 'white' }}>
          <Typography>Kebutuhan : {data?.qty} PCS</Typography>
          <Typography>Terpenuhi : {data?.fulfilled} PCS</Typography>
          <Typography>Rencana : {data?.need} PCS</Typography>
          <Typography>Kekurangan : {data?.need} PCS</Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
