import { useCallback, useMemo } from 'react'
import { useQuery } from 'react-query'
import { permission as api } from '@api'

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

function useSelect() {
  return useCallback((result) => {
    let rows
    try {
      rows = result.data.data.reduce((prev, curr) => {
        const { id: permission_id, name: permission_name, title: permission_title } = curr
        let next = prev
        const split = permission_name.split('.')
        const permission = split[split.length - 1]
        const group_title = permission_title.split(' ').slice(1).join(' ')
        const group = split.slice(0, split.length - 1).join('.')
        const index = prev.findIndex((item) => item.group === group)
        if (index !== -1) {
          next[index] = {
            ...next[index],
            permissions: {
              ...next[index]?.permissions,
              [permission]: {
                id: permission_id,
                title: permission_title,
                name: permission_name,
              },
            },
          }
        } else {
          next = next.concat([
            {
              group_title,
              group,
              permissions: {
                [permission]: { id: permission_id, name: permission_name, title: permission_title },
              },
            },
          ])
        }
        return next
      }, [])
    } catch (e) {
      rows = []
    }
    return {
      ...result.data,
      rows,
    }
  }, [])
}

function useIsChecked() {
  const { control } = useFormContext()
  const values = useWatch({ control, defaultValue: { permissions: [] } })
  const { permissions } = values
  const names = useMemo(
    () => permissions?.map((permission) => permission.name) ?? [],
    [permissions]
  )
  return useCallback(
    (permission) => {
      const val = names.includes(permission.name)
      return val
    },
    [names]
  )
}

const useHandleChange = () => {
  const { getValues, setValue } = useFormContext()
  const permissions = getValues('permissions')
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
      setValue('permissions', next)
    },
    [permissions, setValue]
  )
}

function PermissionFields() {
  const isChecked = useIsChecked()

  const select = useSelect()
  const handleChange = useHandleChange()
  const { isSuccess, data, isLoading, isFetching } = useQuery(
    ['permission-field', 'list'],
    async () =>
      api.index({
        params: {
          page: 1,
          limit: 1000,
        },
      }),
    {
      select,
    }
  )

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
              <TableCell sx={{ ...sx.tableCell, ...sx.tableCellHead }}>Buat</TableCell>
              <TableCell sx={{ ...sx.tableCell, ...sx.tableCellHead }}>Lihat</TableCell>
              <TableCell sx={{ ...sx.tableCell, ...sx.tableCellHead }}>Ubah</TableCell>
              <TableCell sx={{ ...sx.tableCell, ...sx.tableCellHead }}>Hapus</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isSuccess &&
              data.rows.map((item) => (
                <TableRow key={item.id}>
                  <TableCell sx={{ ...sx.tableCell, ...sx.tableCellSwitch }}>
                    <Tooltip title={item.permissions.index.title}>
                      <Switch
                        checked={isChecked(item.permissions.index)}
                        onChange={handleChange(item.permissions.index)}
                      />
                    </Tooltip>
                  </TableCell>
                  <TableCell sx={{ ...sx.tableCell, ...sx.tableCellHead }}>
                    {item.group_title}
                  </TableCell>
                  {['store', 'show', 'update', 'destroy'].map((action) => (
                    <TableCell sx={sx.tableCell}>
                      <Tooltip title={item.permissions[action].title}>
                        <Checkbox
                          color="success"
                          disabled={isLoading || isFetching}
                          checked={isChecked(item.permissions[action])}
                          onChange={handleChange(item.permissions[action])}
                        />
                      </Tooltip>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  )
}

export default PermissionFields
