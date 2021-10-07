import { Box, Typography } from '@mui/material'
import { Fragment } from 'react'
import { MultiListDragAndDrop } from '@sanlog/examples'

function Order() {
  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Typography>No Content</Typography>
        <MultiListDragAndDrop />
      </Box>
    </Fragment>
  )
}

export default Order
