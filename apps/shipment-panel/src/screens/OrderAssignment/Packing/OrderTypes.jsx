import { TextField as MuiTextField, MenuItem } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import { useQuery } from 'react-query'
import { enums as api } from '@api'
import flat from 'flat'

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

function useCategoryEnums() {
  const { data } = useQuery(['option-lading-categories'], () => api.lading_categories())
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

function Category(props) {
  const { name, label = 'Jenis' } = props
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = useCategoryEnums()
  const fields = register(name)
  const value = useWatch({ control, name })

  const { errors } = useFormState()
  const flattenErrors = flat(errors)

  return (
    <Fragment>
      <MuiTextField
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
          Kategori
        </MenuItem>
        {options.map(renderOptions)}
      </MuiTextField>
    </Fragment>
  )
}

export { useCategoryEnums }

export default memo(Category)
