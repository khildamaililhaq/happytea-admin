import { TextField as MuiTextField } from '@mui/material'
import { Fragment, memo, useMemo, useRef } from 'react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import flat from 'flat'

function TextFieldRegex(props) {
  const selection = useRef(null)
  const {
    label,
    name,
    sx,
    disabled,
    regex = /[^a-zA-Z\s]+/,
    maxLength,
    endAdornment,
    ...restProps
  } = props
  const { control, register, getValues } = useFormContext()
  const { ref, onChange, ...field } = register(name)
  const value = useWatch({ name, control, disabled })
  const { errors } = useFormState()
  const textFieldProps = {
    ...restProps,
  }

  const handleChange = useMemo(
    () => (e) => {
      const previous = getValues(name)
      const _e = e
      let _input_value = _e?.target?.value ?? ''
      _input_value = !_input_value.match?.(regex) ? _input_value : previous
      _e.target.value = _input_value
      onChange(_e)
      selection.current = null
    },
    [getValues, name, onChange, regex]
  )

  const handleSelect = useMemo(
    () => (e) => {
      const _e = e
      const _selectionStart = _e?.target?.selectionStart
      const _selectionEnd = _e?.target?.selectionEnd
      selection.current = [_selectionStart, _selectionEnd]
    },
    []
  )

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
          maxLength,
        },
        endAdornment,
      }}
      label={label}
      value={value ?? ''}
      inputRef={ref}
      helperText={flattenErrors[`${name}.message`] ?? <Fragment>&nbsp;</Fragment>}
      error={flattenErrors[`${name}.message`]}
      {...field}
      onChange={handleChange}
      onInput={(e) => e.preventDefault()}
      onSelect={handleSelect}
    />
  )
}

const MemoizedTextField = memo(TextFieldRegex)

MemoizedTextField.displayName = 'TextFieldRegex'

export default MemoizedTextField
