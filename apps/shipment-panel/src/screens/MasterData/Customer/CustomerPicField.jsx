/* eslint-disable no-unused-vars */
import { Fragment, memo, useEffect } from 'react'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'

function CustomerPicField(props) {
  const { disabled } = props
  const { control, register, setValue } = useFormContext()
  const { ref, ...field } = register('users')
  const value = useWatch({ name: 'users', control, disabled })
  const { errors } = useFormState()

  useEffect(() => {
    let active = true

    if (active) {
      setValue('users', [
        {
          name: 'test',
        },
      ])
    }

    return () => {
      active = false
    }
  }, [setValue])

  return <input type="hidden" {...field} value={value} />
}

export default CustomerPicField
