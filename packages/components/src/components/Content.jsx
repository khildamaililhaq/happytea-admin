import { memo } from 'react'
import { Box, Stack, Typography, Backdrop } from '@mui/material'

const sx = {
  content_container: {
    flex: 1,
    position: 'relative',
  },
  content_overflow: {
    width: '100%',
    overflowY: 'auto',
    position: 'relative',
    flex: 1,
    backgroundColor: '#FFFFFF',
    '&::-webkit-scrollbar': {
      width: 6,
      height: 6,
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: 'rgba(0,0,0,0.05)',
      // boxShadow: '1px 0px 2px 1px rgb(0, 0, 0, 0.1) inset',
    },
    '&::-webkit-scrollbar-thumb': {
      borderRadius: 0,
      backgroundColor: '#CCCCCC',
    },
  },
  content: {
    position: 'absolute',
    width: '100%',
    minWidth: (theme) => theme.breakpoints.values.sm,
  },
  content_footer: {
    py: 1,
    px: 2,
    backgroundColor: '#FFFFFF',
  },
  content_footer_text: { color: 'gray' },
}

function Content(props) {
  const { children } = props
  return (
    <Stack sx={sx.content_container}>
      <Backdrop
        sx={{
          backgroundColor: 'rgba(0,0,0,0)',
          zIndex: (theme) => theme.zIndex.drawer + 1,
          position: 'absolute',
        }}
        open={false}
      />
      <Box sx={sx.content_overflow}>
        <Stack sx={sx.content}>{children}</Stack>
      </Box>
      <Box sx={sx.content_footer}>
        <Typography sx={sx.content_footer_text}>PT Anugrah Catur Putra Santoso</Typography>
      </Box>
    </Stack>
  )
}

export default memo(Content)
