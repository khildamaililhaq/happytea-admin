import { Box, Typography, Paper } from '@mui/material'
import { Fragment } from 'react'

function MasterDataGarage() {
  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Paper variant="outlined" square sx={{ p: 2, textAlign: 'center' }}>
          <Typography>Garage</Typography>
        </Paper>
      </Box>
    </Fragment>
  )
}

export default MasterDataGarage
