import MuiDatePicker from '@mui/lab/DateTimePicker'
import { TextField as MuiTextField } from '@mui/material'
import { ClassNames } from '@emotion/react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import { useMemo, memo, Fragment } from 'react'
import useInputRef from '@lib/useInputRef'
import get from 'lodash/get'
import flat from 'flat'

function useRenderInput({ name }) {
  const { errors } = useFormState()
  const flattenErrors = flat(errors)
  return useMemo(() => {
    return ({ value, ...props }) => {
      return (
        <MuiTextField
          size="small"
          fullWidth
          value={value}
          {...props}
          helperText={flattenErrors[`${name}.message`] ?? <Fragment>&nbsp;</Fragment>}
          error={flattenErrors[`${name}.message`]}
        />
      )
    }
  }, [flattenErrors, name])
}

function useHandleChange(args) {
  const { name } = args
  const { setValue, control } = useFormContext()
  const { touchedFields } = useFormState({ control, name })
  const isTouched = !!touchedFields?.[name] || !!get(touchedFields, name)
  return useMemo(() => {
    return (...functionAgs) => {
      let [value] = functionAgs
      const [, string] = functionAgs

      // eslint-disable-next-line no-self-assign
      if (value && value.isValid()) value = value?.format('YYYY-MM-DD HH')
      else if (value === null) value = null
      else value = string

      if (!isTouched) setValue(name, value, { shouldTouch: true, shouldValidate: true })
      else setValue(name, value, { shouldValidate: true })
    }
  }, [name, setValue, isTouched])
}

function DateField(props) {
  const { name, label, ...rest } = props
  const { control, register } = useFormContext()
  const field = register(name)
  const { ref } = field
  const value = useWatch({ control, name })
  const renderInput = useRenderInput({ name })
  const [inputRef] = useInputRef({ ref })
  const handleChange = useHandleChange({ name })
  return (
    <ClassNames>
      {() => (
        <MuiDatePicker
          label={label}
          value={value === '' ? null : value}
          ampm={false}
          renderInput={renderInput}
          inputRef={inputRef}
          onChange={handleChange}
          {...rest}
        />
      )}
    </ClassNames>
  )
}

export default memo(DateField)
