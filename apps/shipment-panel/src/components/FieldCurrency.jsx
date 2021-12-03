/* eslint-disable no-unused-vars */
import { TextField as MuiTextField } from '@mui/material'
import ReactNumberFormat from 'react-number-format'
import { memo, useMemo, Fragment } from 'react'
import { useWatch, useFormContext, useFormState } from 'react-hook-form'
import flat from 'flat'

const FieldCurrency = ({ format, label, name, sx, disabled, textFieldProps = {}, ...props }) => {
  const { register, control } = useFormContext()
  const { ref, onChange } = register(name)
  const value = useWatch({ name, control, disabled })
  const { errors } = useFormState()

  const flattenErrors = flat(errors)

  const handleValueChange = useMemo(
    () =>
      (values, { event, source }) => {
        if (source === 'event') {
          const _e = event
          _e.target.value = values?.value
          onChange(_e)
        }
      },
    [onChange]
  )

  return (
    <ReactNumberFormat
      {...props}
      label={label}
      name={name}
      value={value}
      format={format}
      onValueChange={handleValueChange}
      inputRef={ref}
      customInput={MuiTextField}
      decimalSeparator="."
      thousandSeparator=","
      prefix="Rp. "
      fullWidth
      size="small"
      helperText={flattenErrors[`${name}.message`]}
      error={flattenErrors[`${name}.message`]}
      InputProps={{
        ...textFieldProps?.InputProps,
        inputProps: {
          ...textFieldProps?.inputProps,
          autoComplete: 'off',
          spellCheck: 'false',
        },
      }}
    />
  )
}

const MemoizedFieldCurrency = memo(FieldCurrency)

MemoizedFieldCurrency.displayName = 'FieldCurrency'

export default MemoizedFieldCurrency
