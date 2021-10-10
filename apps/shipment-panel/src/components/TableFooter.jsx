import { Fragment, memo, useMemo } from 'react'
import { Box, Stack, Typography } from '@mui/material'
import { TablePagination } from '@sanlog/components'

function TableFooter(props) {
  const { currentPage, totalPage, totalData, title, loading = false } = props

  const textSX = useMemo(
    () => ({
      color: (theme) => (loading ? theme?.palette?.text?.disabled : theme?.palette?.text?.primary),
    }),
    [loading]
  )
  return (
    <Fragment>
      <Stack direction="row">
        <Box sx={{ p: 2 }}>
          <Typography sx={textSX} component="span">
            Halaman
          </Typography>
          <Typography sx={textSX} component="span">{` ${currentPage ?? 1} `}</Typography>
          <Typography sx={textSX} component="span">
            {' '}
            Dari{' '}
          </Typography>
          <Typography sx={textSX} component="span">
            {totalPage ?? 1}
          </Typography>
        </Box>
        <Stack sx={{ p: 2, flex: 1 }} alignItems="center" justifyContent="center">
          {totalPage > 1 && (
            <TablePagination
              totalPage={totalPage ?? 1}
              currentPage={currentPage ?? 1}
              disabled={loading}
            />
          )}
        </Stack>
        <Box sx={{ p: 2 }}>
          <Typography sx={textSX} component="span">
            Total
          </Typography>
          <Typography sx={textSX} component="span">{` ${totalData ?? 0} `}</Typography>
          <Typography sx={textSX} component="span">
            {title ?? 'Data'}
          </Typography>
        </Box>
      </Stack>
    </Fragment>
  )
}

export default memo(TableFooter)
