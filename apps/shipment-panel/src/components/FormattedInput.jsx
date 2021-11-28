/* eslint-disable react/prop-types */
/* eslint-disable semi */

import React, { useMemo } from 'react'
import NumberFormat from 'react-number-format'

export const InputComponentNumberWithComma = (props) => {
  const { value, onChange, name, inputRef, ...restProps } = props
  const handleOnChange = useMemo(
    () => (e) => {
      const event = { target: { value: undefined } }
      event.target.value = e.floatValue
      onChange(event)
    },
    [onChange]
  )

  const propsValue = useMemo(() => {
    const stringValue = value
    return stringValue
  }, [value])

  return (
    <NumberFormat
      allowedDecimalSeparators={[',']}
      allowNegative={false}
      {...restProps}
      thousandSeparator="."
      decimalSeparator=","
      spellCheck={false}
      getInputRef={inputRef}
      value={propsValue}
      onValueChange={handleOnChange}
    />
  )
}

export const InputPercentage = (props) => {
  const { value, onChange, name, inputRef, ...restProps } = props
  const handleOnChange = useMemo(
    () => (e) => {
      const event = { target: { value: undefined } }
      event.target.value = e.floatValue
      onChange(event)
    },
    [onChange]
  )

  const propsValue = useMemo(() => {
    const stringValue = value
    return stringValue
  }, [value])

  return (
    <NumberFormat
      allowedDecimalSeparators={[',', '.']}
      allowNegative={false}
      {...restProps}
      decimalSeparator=","
      spellCheck={false}
      getInputRef={inputRef}
      value={propsValue}
      onValueChange={handleOnChange}
    />
  )
}

export const InputComponentNumberWithoutComma = (props) => {
  const { value, onChange, name, inputRef, ...restProps } = props
  const handleOnChange = useMemo(
    () => (e) => {
      const event = { target: { value: undefined } }
      event.target.value = e.floatValue
      onChange(event)
    },
    [onChange]
  )

  const propsValue = useMemo(() => {
    const stringValue = value
    return stringValue
  }, [value])

  return (
    <NumberFormat
      decimalScale={0}
      allowedDecimalSeparators={[',']}
      allowNegative={false}
      {...restProps}
      thousandSeparator="."
      decimalSeparator=","
      spellCheck={false}
      getInputRef={inputRef}
      value={propsValue}
      onValueChange={handleOnChange}
    />
  )
}

export const InputComponentAlpha = (props) => {
  const { value, onChange, name, inputRef, ...restProps } = props

  const handleOnChange = useMemo(
    () => (e) => {
      let targetValue = e?.target?.value

      if (!targetValue) targetValue = ''

      onChange({ ...e, target: { ...e.target, value: targetValue } })
    },
    [onChange]
  )

  const propsValue = useMemo(() => {
    let stringValue = ''

    if (value) {
      stringValue = !value?.match?.(/[^a-zA-Z\s]+/) ? value : value?.slice?.(0, -1)
      stringValue = stringValue ?? ''
    }

    return stringValue
  }, [value])

  return (
    <input
      {...restProps}
      spellCheck={false}
      ref={inputRef}
      value={propsValue}
      onChange={handleOnChange}
    />
  )
}
