/* eslint-disable no-unused-vars */
import { TextField as MuiTextField, MenuItem, Box, Chip } from '@mui/material'
import { memo, Fragment, useMemo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useQuery } from 'react-query'
import { plant as api } from '@api'

function useRenderOptions() {
  return useMemo(() => {
    return (option) => {
      const {
        plant: { id, name },
      } = option
      return (
        <MenuItem key={id} value={id}>
          {name}
        </MenuItem>
      )
    }
  }, [])
}

function PlantField({ options }) {
  const name = 'plants'
  const { register, control } = useFormContext()
  const renderOptions = useRenderOptions()

  const fields = register(name)
  const value = useWatch({ control, name })

  return (
    <Fragment>
      <MuiTextField
        label="Plant"
        size="small"
        fullWidth
        select
        SelectProps={{
          renderValue: (selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((item) => {
                const option = options.find((opt) => opt?.plant?.id === item)

                return <Chip key={option?.plant?.id} label={option?.plant?.name} />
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

export default memo(PlantField)
