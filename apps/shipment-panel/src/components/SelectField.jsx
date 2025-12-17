import { TextField as MuiTextField, MenuItem } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import flat from 'flat'
import { useQuery } from 'react-query'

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

function useEnums(data) {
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

function labelling(api, value) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { data } = useQuery(['enum'], () => api())
  return data?.data[value] || '-'
}

function SelectField({ name, api, label, ...props }) {
  const { data } = useQuery([name], () => api())
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = useEnums(data)
  const fields = register(name)
  const value = useWatch({ control, name })
  const { errors } = useFormState()
  const flattenErrors = flat(errors)

  return (
    <Fragment>
      <MuiTextField
        {...props}
        label={label}
        size="small"
        fullWidth
        select
        {...fields}
        value={value ?? ''}
        helperText={flattenErrors[`${name}.message`] ?? <Fragment>&nbsp;</Fragment>}
        error={flattenErrors[`${name}.message`]}
      >
        <MenuItem sx={{ '&': { color: 'rgba(0, 0, 0, 0.38)' } }} value="">
          {label} {value}
        </MenuItem>
        {options.map(renderOptions)}
      </MuiTextField>
    </Fragment>
  )
}

export { useEnums, labelling }
export default memo(SelectField)
