import { TextField as MuiTextField, MenuItem } from '@mui/material'
import { memo, useMemo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useQuery } from 'react-query'
import { role as api } from '@api'

function useRenderOptions() {
  return useMemo(() => {
    return (option) => {
      const [value, label] = option
      return (
        <MenuItem key={value} value={value}>
          {label}
        </MenuItem>
      )
    }
  }, [])
}

function usePositionEnums() {
  const { data, isSuccess } = useQuery('role_options', () =>
    api.index({
      params: {
        filters: [{ key: 'name', value: 'Driver, Customer, Field Officer', where: 'not_in' }],
      },
    })
  )
  const enums = useMemo(() => {
    return isSuccess ? data?.data?.data?.map?.(({ id, name }) => [id, name]) : []
  }, [data, isSuccess])

  const toLabel = useMemo(
    () => (key) => enums.find(([keyString]) => keyString === key)?.[1],
    [enums]
  )

  return {
    enums,
    toLabel,
  }
}

function RoleField() {
  const name = 'user.role_id'
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = usePositionEnums()
  const fields = register(name)
  const value = useWatch({ control, name })

  return (
    <MuiTextField
      label="Role"
      size="small"
      fullWidth
      select
      {...fields}
      value={options?.length ? value ?? '' : ''}
    >
      <MenuItem sx={{ '&': { color: 'rgba(0, 0, 0, 0.38)' } }} value="">
        Role
      </MenuItem>
      {options.map(renderOptions)}
    </MuiTextField>
  )
}

export default memo(RoleField)
