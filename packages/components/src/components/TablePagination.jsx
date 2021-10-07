import { Pagination } from '@mui/material'
import { memo } from 'react'
import useQueryString from '@lib/hooks/useQueryString'

function TablePagination(props) {
  const { totalPage, currentPage } = props
  const { setPage } = useQueryString()
  const sx = {
    '& .MuiPaginationItem-root': {
      lineHeight: (theme) => theme.typography.pxToRem(12),
      fontSize: (theme) => theme.typography.pxToRem(12),
    },
  }
  return (
    <Pagination
      count={totalPage}
      page={currentPage}
      color="primary"
      size="small"
      siblingCount={1}
      shape="rounded"
      sx={sx}
      onChange={(e, page) => setPage(`${page}`)}
    />
  )
}

export default memo(TablePagination)
