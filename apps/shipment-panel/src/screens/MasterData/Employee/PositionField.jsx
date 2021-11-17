import { TextField as MuiTextField, MenuItem } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useQuery } from 'react-query'
import { enums as api } from '@api'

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
  const { data } = useQuery(['option-employee-positions'], () => api.employee_positions())
  const enums = useMemo(() => (data?.data ? Object.entries(data?.data ?? {}) : []), [data])

  const toLabel = useMemo(
    () => (key) => enums.find(([keyString]) => keyString === key)?.[1] ?? '',
    [enums]
  )

  return {
    enums,
    toLabel,
  }
}

function Position() {
  const name = 'position'
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = usePositionEnums()
  const fields = register('position')
  const value = useWatch({ control, name })

  return (
    <Fragment>
      <MuiTextField label="Jabatan" size="small" fullWidth select {...fields} value={value ?? ''}>
        <MenuItem sx={{ '&': { color: 'rgba(0, 0, 0, 0.38)' } }} value="">
          Jabatan
        </MenuItem>
        {options.map(renderOptions)}
      </MuiTextField>
    </Fragment>
  )
}

export { usePositionEnums }
export default memo(Position)
