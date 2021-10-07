import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TableSortLabel,
  ButtonBase,
  Stack,
  Box,
  Checkbox,
} from '@mui/material'
import { forwardRef } from 'react'
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material'
import { SvgImage } from '@sanlog/components'

const TableSortLabelIcon = forwardRef((props, ref) => {
  return (
    <Stack {...props} ref={ref} sx={{}}>
      <Box
        component={ButtonBase}
        sx={{
          borderRadius: '50%',
          color: (theme) => theme.palette.primary.main,
        }}
      >
        <SvgImage icon={KeyboardArrowUp} fontSize="small" />
      </Box>
      <Box
        component={ButtonBase}
        sx={{
          borderRadius: '50%',
          color: (theme) => theme.palette.grey[400],
        }}
      >
        <SvgImage icon={KeyboardArrowDown} fontSize="small" />
      </Box>
    </Stack>
  )
})

const sortable = true

function BaseTable(props) {
  const {
    getTableProps,
    page,
    prepareRow,
    headerGroups,
    visibleColumns = [],
    loading = true,
    getTableBodyProps = () => null,
    selectable = true,
  } = props

  const cellSX = { px: 1, py: 1 }

  return (
    <TableContainer sx={{ flex: 1, overflow: 'initial' }}>
      <Table {...getTableProps()} stickyHeader>
        <TableHead>
          {headerGroups.map((headerGroup) => (
            <TableRow {...headerGroup.getHeaderGroupProps()}>
              {selectable && (
                <TableCell padding="checkbox" sx={cellSX}>
                  <Checkbox color="primary" size="small" />
                </TableCell>
              )}
              {headerGroup.headers.map((column) => (
                <TableCell
                  {...column.getHeaderProps()}
                  variant="head"
                  sx={cellSX}
                >
                  {column.render('Header')}
                  {sortable && (
                    <TableSortLabel
                      direction="desc"
                      active
                      IconComponent={TableSortLabelIcon}
                    />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody {...getTableBodyProps()}>
          {!loading && page.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={
                  (selectable
                    ? visibleColumns?.length + 1
                    : visibleColumns?.length) || 1
                }
                sx={cellSX}
              >
                <Typography sx={{ '&': { textAlign: 'center' } }}>
                  Tidak Ada Data
                </Typography>
              </TableCell>
            </TableRow>
          )}
          {loading && (
            <TableRow>
              <TableCell
                colSpan={
                  (selectable
                    ? visibleColumns?.length + 1
                    : visibleColumns?.length) || 1
                }
                sx={cellSX}
              >
                <Typography sx={{ '&': { textAlign: 'center' } }}>
                  Loading
                </Typography>
              </TableCell>
            </TableRow>
          )}
          {page.map((row) => {
            prepareRow(row)
            return (
              <TableRow {...row.getRowProps()}>
                {selectable && (
                  <TableCell padding="checkbox" sx={cellSX}>
                    <Checkbox color="primary" size="small" />
                  </TableCell>
                )}
                {row.cells.map((cell) => {
                  return (
                    <TableCell {...cell.getCellProps()} sx={cellSX}>
                      {cell.render('Cell')}
                    </TableCell>
                  )
                })}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default BaseTable
