import { Pagination } from '@mui/material'
import { memo } from 'react'
import { useQueryString } from '@sanlog/hooks'

function TablePagination(props) {
  const { totalPage, currentPage, disabled = false } = props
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
      shape="circular"
      sx={sx}
      onChange={(e, page) => setPage(`${page}`)}
      disabled={disabled}
    />
  )
}

export default memo(TablePagination)
