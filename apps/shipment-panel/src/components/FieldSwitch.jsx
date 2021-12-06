/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import StyledSwitch from './StyledSwitch'

const FieldSwitch = ({ name, label }) => {
  const { register, watch, setValue } = useFormContext()
  const [defaultChecked, setDefaultChecked] = useState(true)
  const defaultValue = watch(name)

  const onChange = (e) => {
    const { checked } = e.target
    if (checked) {
      setValue(name, checked, { shouldValidate: true })
      setDefaultChecked()
    } else {
      setValue(name, checked, { shouldValidate: true })
    }
  }

  useEffect(() => {
    setDefaultChecked(defaultValue)
  }, [defaultValue])

  return <StyledSwitch name={name} label={label} onChange={onChange} checked={defaultChecked} />
}

export default FieldSwitch
