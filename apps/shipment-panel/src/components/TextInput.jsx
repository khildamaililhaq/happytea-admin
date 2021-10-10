import { TextField } from '@mui/material'
import { memo } from 'react'
import { useFormContext, useController } from 'react-hook-form'

function TextInput(props) {
  const { label, name, sx } = props
  const { control } = useFormContext()
  const {
    field: { ref, ...restFieldProps },
  } = useController({ name, control })
  return (
    <TextField
      fullWidth
      label={label}
      size="small"
      InputProps={{
        inputProps: {
          autoComplete: 'off',
          spellCheck: 'false',
        },
      }}
      {...restFieldProps}
      inputRef={ref}
      sx={{ ...sx }}
    />
  )
}

export default memo(TextInput)
