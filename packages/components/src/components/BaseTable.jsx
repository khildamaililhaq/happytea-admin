/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable no-shadow */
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
  Collapse,
} from '@mui/material'
import { forwardRef, Fragment } from 'react'
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material'
import { SvgImage } from '@sanlog/components'
import PerPage from './PerPage'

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

const sx = {
  tableContainer: { flex: 1, overflow: 'initial', borderRadius: (theme) => theme.spacing(1) },
  table: { borderRadius: (theme) => theme.spacing(1), px: 1, pb: 1 },
  tableHead: {
    '&': {
      backgroundColor: '#F0F1F9',
      borderTopLeftRadius: (theme) => theme.spacing(1),
      borderTopRightRadius: (theme) => theme.spacing(1),
      borderBottomRightRadius: (theme) => theme.spacing(1),
      borderBottomLeftRadius: (theme) => theme.spacing(1),
    },
    '& .MuiTableCell-head.MuiTableCell-stickyHeader': {
      backgroundColor: '#F0F1F9',
    },
    '& .MuiTableCell-root': {
      backgroundColor: 'transparent',
    },
    '& > tr': {
      borderTopRightRadius: (theme) => theme.spacing(1),
      borderTopLeftRadius: (theme) => theme.spacing(1),
      borderBottomRightRadius: (theme) => theme.spacing(1),
      borderBottomLeftRadius: (theme) => theme.spacing(1),
      '& > th:first-of-type': {
        borderTopLeftRadius: (theme) => theme.spacing(1),
        borderBottomLeftRadius: (theme) => theme.spacing(1),
      },
      '& > th:last-of-type': {
        borderTopRightRadius: (theme) => theme.spacing(1),
        borderBottomRightRadius: (theme) => theme.spacing(1),
      },
      '& > th': {
        borderBottom: '0 none',
      },
    },
  },
  cell: {
    px: 1.5,
    py: 1.5,
    minHeight: 57,
    height: 57,
    borderBottom: '1px solid rgba(0,0,0,0.0375)',
  },
}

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
    sortable = true,
    PerPageComponent = null,
    SearchComponent = null,
    FilterComponent = null,
    renderRowSubComponent,
  } = props

  return (
    <TableContainer sx={sx.tableContainer}>
      {(!!FilterComponent || !!PerPageComponent || !!SearchComponent) && (
        <Stack flexDirection="row" sx={{ px: 2, py: 2 }}>
          <Stack flexDirection="row" sx={{ flex: 1 }}>
            {!!SearchComponent && <SearchComponent />}
            <PerPage />
            {!!PerPageComponent && <PerPage />}
          </Stack>
          <Box>{!!FilterComponent && <FilterComponent />}</Box>
        </Stack>
      )}
      <Table {...getTableProps()} sx={sx.table} stickyHeader>
        <TableHead sx={sx.tableHead}>
          {headerGroups.map((headerGroup) => (
            <TableRow {...headerGroup.getHeaderGroupProps()} sx={{}}>
              {selectable && (
                <TableCell padding="checkbox" sx={sx.cell}>
                  <Checkbox color="primary" size="small" />
                </TableCell>
              )}
              {headerGroup.headers.map((column) => (
                <TableCell
                  {...column.getHeaderProps()}
                  variant="head"
                  sx={{ ...sx.cell, fontWeight: 'bold' }}
                >
                  {column.render('Header')}
                  {sortable && (
                    <TableSortLabel direction="desc" active IconComponent={TableSortLabelIcon} />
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
                colSpan={(selectable ? visibleColumns?.length + 1 : visibleColumns?.length) || 1}
                sx={sx.cell}
              >
                <Typography sx={{ '&': { textAlign: 'center' } }}>Tidak Ada Data</Typography>
              </TableCell>
            </TableRow>
          )}
          {/* {loading && (
            <TableRow>
              <TableCell
                colSpan={(selectable ? visibleColumns?.length + 1 : visibleColumns?.length) || 1}
                sx={sx.cell}
              >
                <Typography sx={{ '&': { textAlign: 'center' } }}>Loading</Typography>
              </TableCell>
            </TableRow>
          )} */}
          {page.map((row) => {
            prepareRow(row)
            return (
              <Fragment {...row.getRowProps()}>
                <TableRow>
                  {selectable && (
                    <TableCell padding="checkbox" sx={sx.cell}>
                      <Checkbox color="primary" size="small" />
                    </TableCell>
                  )}
                  {row.cells.map((cell) => {
                    return (
                      <TableCell
                        {...cell.getCellProps()}
                        sx={{ ...sx.cell, ...(row.isExpanded ? { borderBottom: '0 none' } : {}) }}
                      >
                        {cell.render('Cell')}
                      </TableCell>
                    )
                  })}
                </TableRow>
                {renderRowSubComponent?.({ row, tableProps: props }) ?? null}
              </Fragment>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default BaseTable
