/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
import React, { useState, Fragment, useEffect, useCallback } from 'react'
import TextField from '@mui/material/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import CircularProgress from '@mui/material/CircularProgress'
import { useQuery } from 'react-query'
import { Controller, useFormContext } from 'react-hook-form'
import { Typography } from '@mui/material'
import flat from 'flat'

const AsyncField = ({ name, api, searchKey, label, disabled, getOptionLabel, ...props }) => {
  const { fieldReference } = props
  const {
    setValue,
    getValues,
    watch,
    formState: { errors },
  } = useFormContext()
  const [fieldValue, setFieldValue] = useState(null)
  const [options, setOptions] = useState([])
  const [params, setParams] = useState(null)

  const defaultValue = getValues(name)

  const flattenErrors = flat(errors)
  const reference = watch(fieldReference)

  const filteredOption = useCallback(
    (data) => data.filter((item) => item?.id !== reference?.id),
    [reference]
  )

  const query = useQuery([`${name}-autocomplete`, params], () => api(params), {
    keepPreviousData: true,
    enabled: reference !== '',
    onSuccess: (data) => {
      let result = data?.data?.data

      if (fieldReference && reference) {
        result = filteredOption(result)
      }

      setOptions(result)
    },
  })

  const onChangeTextField = (e) =>
    setParams({
      params: {
        'searches[0][key]': searchKey,
        'searches[0][value]': e.target.value,
      },
    })

  const onChangeAutocomplete = (e, value, reason) => {
    if (reason === 'selectOption') {
      setValue(name, value, { shouldValidate: true })
      setFieldValue(value)
    } else {
      setFieldValue(null)
      setValue(name, '', { shouldValidate: true })
    }
  }

  useEffect(() => {
    if (defaultValue && defaultValue !== '') {
      setFieldValue(defaultValue)
    }
  }, [defaultValue])

  useEffect(() => {
    if (reference !== '') {
      query.refetch()
    }
  }, [reference])

  useEffect(() => {
    if (reference !== '') {
      setFieldValue(null)
      setValue(name, '', { shouldValidate: true })
    }
  }, [reference])

  return (
    <Autocomplete
      id={`${name}-autocomplete`}
      {...props}
      disabled={disabled || reference === ''}
      onChange={onChangeAutocomplete}
      value={fieldValue}
      filterOptions={(x) => x}
      isOptionEqualToValue={(option, value) => option?.id === value?.id}
      getOptionLabel={getOptionLabel}
      options={options}
      loading={query.isLoading}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          onChange={onChangeTextField}
          size="small"
          disabled={disabled}
          helperText={
            flattenErrors[`${name}.message`] && (
              <Typography color="error" variant="caption">
                {flattenErrors[`${name}.message`]}
              </Typography>
            )
          }
          placeholder="Ketik sesuatu..."
          InputProps={{
            sx: {
              border: flattenErrors[`${name}.message`] && 'solid red 1px',
            },
            ...params.InputProps,
            endAdornment: (
              <Fragment>
                {query.isLoading ? <CircularProgress color="inherit" size={20} /> : null}
                {params.InputProps.endAdornment}
              </Fragment>
            ),
          }}
        />
      )}
    />
  )
}

const AutocompleteField = ({
  name,
  api,
  searchKey,
  label,
  disabled,
  getOptionLabel,
  rules,
  fieldReference,
}) => {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => {
        return (
          <AsyncField
            api={api}
            searchKey={searchKey}
            label={label}
            disabled={disabled}
            getOptionLabel={getOptionLabel}
            name={name}
            fieldReference={fieldReference}
            {...field}
            {...fieldState}
          />
        )
      }}
    />
  )
}

export default AutocompleteField
