/* eslint-disable no-unused-vars */
import { TextField as MuiTextField, MenuItem, Box, Chip } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useQuery } from 'react-query'
import { lading as api } from '@api'

function useRenderOptions() {
  return useMemo(() => {
    return (option) => {
      const [, { id, name }] = option
      return (
        <MenuItem key={id} value={id}>
          {name}
        </MenuItem>
      )
    }
  }, [])
}

function useLadingOptions() {
  const { data } = useQuery(['option-lading'], () => api.index())
  const enums = useMemo(
    () => (data?.data?.data ? Object.entries(data?.data?.data ?? {}) : []),
    [data]
  )

  const toLabel = useMemo(
    () => (key) => enums.find(([keyString]) => keyString === key)?.[1] ?? '',
    [enums]
  )

  return {
    enums,
    toLabel,
  }
}

function LadingField() {
  const name = 'ladings'
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const { enums: options } = useLadingOptions()
  const fields = register('ladings')
  const value = useWatch({ control, name })

  return (
    <Fragment>
      <MuiTextField
        label="Muatan"
        size="small"
        fullWidth
        select
        SelectProps={{
          renderValue: (selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((...args) => {
                const [_id, _value] = args
                const _selected = options.find(([, { id: valueId }]) => valueId === _id)?.[1]
                return _selected?.id && <Chip key={_selected?.id} label={_selected?.name} />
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
