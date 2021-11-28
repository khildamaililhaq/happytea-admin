/* eslint-disable no-unused-vars */
import MuiDatePicker from '@mui/lab/DatePicker'
import { TextField as MuiTextField, Stack, IconButton, Grow } from '@mui/material'
import { ClassNames } from '@emotion/react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import { useMemo, memo, Fragment } from 'react'
import { Clear as ClearIcon } from '@mui/icons-material'
import useInputRef from '@lib/useInputRef'
import get from 'lodash/get'
import flat from 'flat'

function useRenderInput({ name }) {
  const { errors } = useFormState()
  const flattenErrors = flat(errors)
  return useMemo(() => {
    return (props) => {
      return (
        <MuiTextField
          size="small"
          fullWidth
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

      if (value && value.isValid()) value = value?.format('YYYY-MM-DD')
      else if (value === null) value = null
      else value = string

      if (!isTouched) setValue(name, value, { shouldTouch: true })
      else setValue(name, value, { shouldValidate: true })
    }
  }, [name, setValue, isTouched])
}

function DateField(props) {
  const { name, label } = props
  const { control, register } = useFormContext()
  const field = register(name)
  const { ref } = field
  const value = useWatch({ control, name })
  const renderInput = useRenderInput({ name })
  const [inputRef] = useInputRef({ ref })
  const handleChange = useHandleChange({ name })
  // eslint-disable-next-line prefer-destructuring
  return (
    <ClassNames>
      {({ css }) => (
        <MuiDatePicker
          label={label}
          value={value === '' ? null : value}
          inputFormat="DD-MM-YYYY"
          mask="__-__-____"
          renderInput={renderInput}
          inputRef={inputRef}
          onChange={handleChange}
        />
      )}
    </ClassNames>
  )
}

export default memo(DateField)
