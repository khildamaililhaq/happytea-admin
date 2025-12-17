/* eslint-disable no-unused-vars */
import { TextField as MuiTextField, MenuItem, Box, Chip } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useQuery } from 'react-query'
import { enums as api } from '@api'

function useRenderOptions() {
  return useMemo(() => {
    return (option) => {
      const [id, name] = option
      return (
        <MenuItem key={id} value={id}>
          {name}
        </MenuItem>
      )
    }
  }, [])
}

function useLadingOptions() {
  const { data } = useQuery(['option-lading'], () => api.customer_category())
  const enums = useMemo(() => Object.entries(data?.data ?? {}), [data])

  const toLabel = useMemo(() => (key) => data?.data[key], [data])

  return {
    enums,
    toLabel,
  }
}

function LadingField() {
  const name = 'customer_categories'
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options, toLabel } = useLadingOptions()
  const fields = register(name)
  const value = useWatch({ control, name })

  return (
    <Fragment>
      <MuiTextField
        label="Listing"
        size="small"
        fullWidth
        select
        SelectProps={{
          renderValue: (selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((...args) => {
                const [_id, _value] = args
                return _id && <Chip key={_id} label={toLabel(_id)} />
              })}
            </Box>
          ),
          multiple: true,
        }}
        {...fields}
        value={value ?? ''}
      >
        {options.map(renderOptions)}
      </MuiTextField>
    </Fragment>
  )
}

export { useLadingOptions }
export default memo(LadingField)
