import { Box, Typography } from '@mui/material'
import { Fragment } from 'react'

function NoContent() {
  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Typography>No Content</Typography>
      </Box>
    </Fragment>
  )
}

export default NoContent
