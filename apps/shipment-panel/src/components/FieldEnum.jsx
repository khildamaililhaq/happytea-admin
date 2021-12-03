import React, { useEffect, useState } from 'react'
import { MenuItem, Typography } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { useQuery } from 'react-query'
import { enums } from '@api'
import { TextField } from './FilterButton'

const FieldEnum = (props) => {
  const { name, label, disabled, type, fieldOptions } = props
  const [options, setOptions] = useState()
  const {
    register,
    formState: { errors },
  } = useFormContext()

  const { isLoading } = useQuery(`${name}-enum`, () => enums?.[type](), {
    enabled: type !== undefined,
    onSuccess: (data) => setOptions(data?.data),
  })

  useEffect(() => {
    setOptions({})
  }, [])

  return (
    <TextField
      {...register(name, { ...fieldOptions })}
      label={label}
      fullWidth
      select
      disabled={isLoading || disabled}
      helperText={
        errors[name] && (
          <Typography variant="caption" color="error">
            {errors?.[name]?.message}
          </Typography>
        )
      }
    >
      {options &&
        Object.keys(options).map((key) => (
          <MenuItem key={key} value={options[key] || ''}>
            {options[key]}
          </MenuItem>
        ))}
    </TextField>
  )
}

export default FieldEnum
