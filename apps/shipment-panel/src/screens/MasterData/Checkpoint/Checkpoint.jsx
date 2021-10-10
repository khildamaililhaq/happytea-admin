import { Box, Typography, Paper } from '@mui/material'
import { Fragment } from 'react'

function MasterDataCheckpoint() {
  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Paper variant="outlined" square sx={{ p: 2, textAlign: 'center' }}>
          <Typography>Checkpoint</Typography>
        </Paper>
      </Box>
    </Fragment>
  )
}

export default MasterDataCheckpoint
