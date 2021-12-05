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

function useVaccineStatusEnums() {
  const { data } = useQuery(['option-vaccine-status'], () => api.option_vaccine_status())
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
  const name = 'vaccine_status'
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = useVaccineStatusEnums()
  const fields = register('vaccine_status')
  const value = useWatch({ control, name })
  const { errors } = useFormState()
  const flattenErrors = flat(errors)

  return (
    <Fragment>
      <MuiTextField
        label="Status Vaksin"
        size="small"
        fullWidth
        select
        {...fields}
        value={value ?? ''}
        helperText={flattenErrors[`${name}.message`] ?? <Fragment>&nbsp;</Fragment>}
        error={flattenErrors[`${name}.message`]}
      >
        <MenuItem sx={{ '&': { color: 'rgba(0, 0, 0, 0.38)' } }} value="">
          Status Vaksin {value}
        </MenuItem>
        {options.map(renderOptions)}
      </MuiTextField>
    </Fragment>
  )
}

export { useVaccineStatusEnums }
export default memo(Position)
