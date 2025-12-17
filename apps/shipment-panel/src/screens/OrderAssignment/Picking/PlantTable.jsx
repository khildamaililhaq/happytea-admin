import { memo } from 'react'
import {
  TableRow,
  TableCell,
  Collapse,
  Table,
  TableContainer,
  TableBody,
  TableHead,
} from '@mui/material'

const sx = {
  tableCell: { paddingBottom: 0, paddingTop: 0, borderBottom: '1px solid rgba(0,0,0,0.0375)' },
  tableCellExpanded: { border: '0 none' },
  inner: {
    tableContainer: { flex: 1, overflow: 'initial', borderRadius: (theme) => theme.spacing(1) },
    tableContainerExpanded: {
      border: '0 none',
    },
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
    tableCell: {
      border: '0 none',
    },
  },
}

function SubTable(props) {
  const { rowData } = props
  return (
    <TableRow>
      <TableCell sx={{ ...sx.tableCell, ...(!rowData.isExpanded ? { border: '0 none' } : {}) }} />
      <TableCell
        colSpan={6}
        sx={{ ...sx.tableCell, ...(!rowData.isExpanded ? { border: '0 none' } : {}) }}
      >
        <Collapse in={rowData.isExpanded} timeout="auto" unmountOnExit>
          <TableContainer
            sx={{
              ...sx.inner.tableContainer,
              ...(!rowData.isExpanded ? { border: '0 none' } : {}),
            }}
          >
            <Table sx={{ ...sx.inner.table }}>
              <TableHead sx={{ ...sx.inner.tableHead }}>
                <TableRow>
                  <TableCell sx={{ ...sx.inner.tableCell }}>Varian</TableCell>
                  <TableCell sx={{ ...sx.inner.tableCell }}>Kategori</TableCell>
                  <TableCell sx={{ ...sx.inner.tableCell }}>Jumlah</TableCell>
                  <TableCell sx={{ ...sx.inner.tableCell }}>Jumlah Terpenuhi</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rowData?.originalSubRows?.map?.((data) => (
                  <TableRow>
                    <TableCell key="plant" sx={{ ...sx.inner.tableCell }}>
                      {data?.variant}
                    </TableCell>
                    <TableCell key="plant" sx={{ ...sx.inner.tableCell }}>
                      {data?.category}
                    </TableCell>
                    <TableCell key="plant" sx={{ ...sx.inner.tableCell }}>
                      {data?.qty}
                    </TableCell>
                    <TableCell key="plant" sx={{ ...sx.inner.tableCell }}>
                      {data?.fulfilled_qty}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Collapse>
      </TableCell>
      <TableCell sx={{ ...sx.tableCell, ...(!rowData.isExpanded ? { border: '0 none' } : {}) }} />
    </TableRow>
  )
}

export default memo(SubTable)
