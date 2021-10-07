import { memo } from 'react'
import { Box, Stack, Typography } from '@mui/material'

const sx = {
  content_container: {
    flex: 1,
  },
  content_overflow: {
    width: '100%',
    overflowY: 'auto',
    position: 'relative',
    flex: 1,
    backgroundColor: (theme) => theme.palette.grey[100],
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
        <Stack sx={sx.content}>{children}</Stack>
      </Box>
      <Box sx={sx.content_footer}>
        <Typography>PT. Anugrah Catur Putra Santoso</Typography>
      </Box>
    </Stack>
  )
}

export default memo(Content)
