import { TextField as MuiTextField } from '@mui/material'
import { Fragment, memo } from 'react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import flat from 'flat'

function TextField(props) {
  const { label, name, sx, disabled, ...restProps } = props
  const { control, register } = useFormContext()
  const { ref, ...field } = register(name)
  const value = useWatch({ name, control, disabled })
  const { errors } = useFormState()
  const textFieldProps = {
    ...restProps,
  }

  const flattenErrors = flat(errors)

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
      }}
      label={label}
      value={value ?? ''}
      inputRef={ref}
      helperText={flattenErrors[`${name}.message`] ?? <Fragment>&nbsp;</Fragment>}
      error={flattenErrors[`${name}.message`]}
      {...field}
    />
  )
}

const MemoizedTextField = memo(TextField)

MemoizedTextField.displayName = 'TextField'

export default MemoizedTextField
