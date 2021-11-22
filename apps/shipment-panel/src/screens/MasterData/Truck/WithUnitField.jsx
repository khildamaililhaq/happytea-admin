import { TextField as MuiTextField, Typography } from '@mui/material'
import { Fragment, memo } from 'react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'

function TextField(props) {
  const { label, name, sx, disabled, unit = '', ...restProps } = props
  const { control, register } = useFormContext()
  const { ref, ...field } = register(name)
  const value = useWatch({ name, control, disabled })
  const { errors } = useFormState()
  const textFieldProps = {
    ...restProps,
  }
  return (
    <MuiTextField
      fullWidth
      sx={{ ...sx }}
      size="small"
      {...textFieldProps}
      disabled={disabled}
      InputProps={{
        ...textFieldProps?.InputProps,
        inputProps: {
          ...textFieldProps?.inputProps,
          autoComplete: 'off',
          spellCheck: 'false',
        },
        endAdornment: <Typography>{unit}</Typography>,
      }}
      label={label}
      value={value}
      inputRef={ref}
      helperText={errors?.[name]?.message ?? <Fragment>&nbsp;</Fragment>}
      error={errors?.[name]?.message}
      {...field}
    />
  )
}

const MemoizedTextField = memo(TextField)

MemoizedTextField.displayName = 'TextField'

export default MemoizedTextField
