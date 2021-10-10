import { Box, Typography, Paper } from '@mui/material'
import { Fragment } from 'react'

function NoContent() {
  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Paper variant="outlined" square sx={{ p: 2, textAlign: 'center' }}>
          <Typography>No Content</Typography>
        </Paper>
      </Box>
    </Fragment>
  )
}

export default NoContent
