import { Box, Typography, Paper } from '@mui/material'
import { Fragment } from 'react'

function NotFound() {
  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Paper variant="outlined" square sx={{ p: 2, textAlign: 'center' }}>
          <Typography>Not Found</Typography>
        </Paper>
      </Box>
    </Fragment>
  )
}

export default NotFound
