import { Box, Paper, Typography } from '@mui/material'
import { Fragment } from 'react'

function MasterDataUserAccount() {
  return (
    <Fragment>
      <Fragment>
        <Box sx={{ p: 2 }}>
          <Paper variant="outlined" square sx={{ p: 2, textAlign: 'center' }}>
            <Typography>User Account</Typography>
          </Paper>
        </Box>
      </Fragment>
    </Fragment>
  )
}

export default MasterDataUserAccount
