import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { memo } from 'react'

const sx = {
  tableContainer: {
    flex: 1,
    overflow: 'initial',
    borderRadius: (theme) => theme.spacing(1),
  },
  table: {
    borderRadius: (theme) => theme.spacing(1),
  },
  tableHead: {
    '&': {
      backgroundColor: '#F0F1F9',
      borderTopLeftRadius: (theme) => theme.spacing(1),
      borderTopRightRadius: (theme) => theme.spacing(1),
      borderBottomRightRadius: (theme) => theme.spacing(1),
      borderBottomLeftRadius: (theme) => theme.spacing(1),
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
    fontWeight: 'bold',
    width: 'auto',
  },
}

const TableBase = ({ data }) => {
  const rows = data || []
  const columns = ['P1', 'P2', 'P3', 'P3A', 'P4', 'P5']
  return (
    <TableContainer sx={sx.tableContainer}>
      <Table sx={sx.table}>
        <TableHead sx={sx.tableHead}>
          <TableRow>
            {columns.map((item) => (
              <TableCell sx={sx.cell} key={item}>
                {item}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              {row?.pickup_plants?.map((col) => (
                <TableCell sx={sx.cell} key={col.name}>
                  {col?.estimation_qty}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default memo(TableBase)
