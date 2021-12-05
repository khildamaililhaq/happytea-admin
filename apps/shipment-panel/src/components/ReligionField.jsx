import { TextField as MuiTextField, MenuItem } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import flat from 'flat'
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

function useReligionEnums() {
  const { data } = useQuery(['option-religion'], () => api.option_religion())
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
  const name = 'religion'
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = useReligionEnums()
  const fields = register('religion')
  const value = useWatch({ control, name })
  const { errors } = useFormState()
  const flattenErrors = flat(errors)

  return (
    <Fragment>
      <MuiTextField
        label="Agama"
        size="small"
        fullWidth
        select
        {...fields}
        value={value ?? ''}
        helperText={flattenErrors[`${name}.message`] ?? <Fragment>&nbsp;</Fragment>}
        error={flattenErrors[`${name}.message`]}
      >
        <MenuItem sx={{ '&': { color: 'rgba(0, 0, 0, 0.38)' } }} value="">
          Agama
        </MenuItem>
        {options.map(renderOptions)}
      </MuiTextField>
    </Fragment>
  )
}

export { useReligionEnums }
export default memo(Position)
