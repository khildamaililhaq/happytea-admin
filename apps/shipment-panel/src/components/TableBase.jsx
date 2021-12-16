import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { createElement, memo } from 'react'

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

const TableBase = ({ columns, data }) => {
  const rows = data || []
  return (
    <TableContainer sx={sx.tableContainer}>
      <Table sx={sx.table}>
        <TableHead sx={sx.tableHead}>
          <TableRow>
            {columns.map((item) => (
              <TableCell sx={sx.cell} key={item.accessor}>
                {item.Header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={row.id}>
              {columns.map((col) => (
                <TableCell sx={sx.cell} key={col.name}>
                  {row?.[col?.Cell]
                    ? createElement(row?.[col?.Cell], { index, ...col, ...row })
                    : row?.[col?.accessor]}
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
