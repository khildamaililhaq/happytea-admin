import { useCallback, useMemo } from 'react'
import { useQuery } from 'react-query'
import { orderManagement as api } from '@api'

import {
  Table,
  TableContainer,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Stack,
  Typography,
  Checkbox,
  Tooltip,
} from '@mui/material'
import { useWatch, useFormContext } from 'react-hook-form'
import Switch from './StyledSwitch'

const sx = {
  tableContainer: { flex: 1, overflow: 'initial', borderRadius: (theme) => theme.spacing(1) },
  table: { borderRadius: (theme) => theme.spacing(1) },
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
  tableCell: {
    borderBottom: '0 none',
  },
  tableCellHead: {
    fontWeight: 600,
  },
  tableCellSwitch: {
    width: 15,
  },
}

function useIsChecked() {
  const { control } = useFormContext()
  const values = useWatch({ control, defaultValue: { items: [] } })
  const { items } = values
  const names = useMemo(() => items?.map((permission) => permission.name) ?? [], [items])
  return useCallback(
    (permission) => {
      const val = names.includes(permission)
      return val
    },
    [names]
  )
}

const useHandleChange = () => {
  const { getValues, setValue } = useFormContext()
  const permissions = getValues('items')
  return useCallback(
    (permission) => () => {
      let next = permissions
      const index = next.findIndex((item) => item?.name === permission?.name)
      if (index === -1) {
        next = [...next, permission]
      } else {
        next = next.filter((item) => item?.name !== permission?.name)
      }
      next = next.map(({ id, name }) => ({ id, name }))
      setValue('items', next)
    },
    [permissions, setValue]
  )
}

function PermissionFields() {
  const isChecked = useIsChecked()

  const handleChange = useHandleChange()
  const { isSuccess, data, isLoading, isFetching } = useQuery(
    ['permission-field', 'list'],
    api.permission,
    {
      // select,
    }
  )

  const datas = data?.data || []

  return (
    <Stack direction="column" spacing={2}>
      <Stack direction="row" sx={{ mb: 1 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 18 }}>Hak Akses</Typography>
      </Stack>
      <TableContainer sx={sx.tableContainer}>
        <Table sx={sx.table}>
          <TableHead sx={sx.tableHead}>
            <TableRow sx={sx.tableRow}>
              <TableCell colSpan={2} sx={{ ...sx.tableCell, ...sx.tableCellHead }}>
                Nama Permission
              </TableCell>
              <TableCell sx={{ ...sx.tableCell, ...sx.tableCellHead }}>Cek</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isSuccess &&
              datas.map((item) => (
                <TableRow key={item.id}>
                  <TableCell sx={{ ...sx.tableCell }}>
                    <Typography>{item?.description}</Typography>
                  </TableCell>
                  <TableCell sx={{ ...sx.tableCell, ...sx.tableCellHead }}>
                    {item?.group_title}
                  </TableCell>
                  <TableCell sx={sx.tableCell}>
                    <Tooltip title={item?.name}>
                      <Checkbox
                        color="success"
                        disabled={isLoading || isFetching}
                        checked={isChecked(item?.name)}
                        onChange={handleChange(item)}
                      />
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  )
}

export default PermissionFields
