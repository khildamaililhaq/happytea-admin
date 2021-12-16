import { Grid, Stack, Typography } from '@mui/material'
import React from 'react'
import config from './config'
import List from './TruckList/List'
// import MapIndicator from './MapIndicator'
import MapViewer from './MapViewer'

const Monitoring = () => {
  return (
    <Stack p={2}>
      <Typography sx={{ fontWeight: 'bold', fontSize: '24px', marginBottom: '40px' }}>
        {config.title}
      </Typography>
      <Grid container spacing={2}>
        <Grid item md={4} lg={4} xl={4}>
          <List />
        </Grid>
        <Grid item md={8} lg={8} xl={8}>
          {/* <MapIndicator /> */}
          <MapViewer />
        </Grid>
      </Grid>
    </Stack>
  )
}

export default Monitoring
