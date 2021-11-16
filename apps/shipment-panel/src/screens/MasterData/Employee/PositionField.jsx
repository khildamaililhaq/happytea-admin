import { TextField as MuiTextField, MenuItem } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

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
  const enums = useMemo(
    () => [
      ['driver', 'Driver'],
      ['field_officer', 'Koordinator Lapangan'],
      ['accountant', 'Akuntan'],
      ['admin', 'Admin'],
      ['pool_officer', 'Penanggung Jawab Garasi'],
      ['mechanic', 'Mekanik'],
    ],
    []
  )

  const toLabel = useMemo(
    () => (key) => enums.find(([keyString]) => keyString === key)?.[1],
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
