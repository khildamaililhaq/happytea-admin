import { memo } from 'react'
import { Box, Stack } from '@mui/material'
import { Typography } from '@material-ui/core'

const sx = {
  content_container: {
    flex: 1,
  },
  content_overflow: {
    width: '100%',
    overflowY: 'auto',
    position: 'relative',
    flex: 1,
  },
  content: {
    position: 'absolute',
    width: '100%',
  },
  content_footer: {
    //
    py: 1,
    px: 2,
    backgroundColor: (theme) => theme.palette.grey[200],
  },
}

function Content(props) {
  const { children } = props
  return (
    <Stack sx={sx.content_container}>
      <Box sx={sx.content_overflow}>
        <Box sx={sx.content}>
          <Box>{children}</Box>
        </Box>
      </Box>
      <Box sx={sx.content_footer}>
        <Typography>PT. Anugrah Catur Putra Santoso</Typography>
      </Box>
    </Stack>
  )
}

export default memo(Content)
