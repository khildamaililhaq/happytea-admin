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

function useTrailerCategoriesEnums() {
  const { data } = useQuery(['option-trailer-categories'], () => api.trailer_categories())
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

function TrailerCategories(props) {
  const { name = 'category', label = 'Jenis' } = props
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = useTrailerCategoriesEnums()
  const fields = register(name)
  const value = useWatch({ control, name })

  return (
    <Fragment>
      <MuiTextField label={label} size="small" fullWidth select {...fields} value={value ?? ''}>
        <MenuItem sx={{ '&': { color: 'rgba(0, 0, 0, 0.38)' } }} value="">
          {label}
        </MenuItem>
        {options.map(renderOptions)}
      </MuiTextField>
    </Fragment>
  )
}

export { useTrailerCategoriesEnums }
export default memo(TrailerCategories)
