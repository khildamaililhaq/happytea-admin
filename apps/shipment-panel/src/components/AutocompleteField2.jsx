/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
import React, { useState, Fragment, useEffect } from 'react'
import TextField from '@mui/material/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import CircularProgress from '@mui/material/CircularProgress'
import { useQuery } from 'react-query'
import { Controller, useFormContext } from 'react-hook-form'
import { Typography } from '@mui/material'
import flat from 'flat'

const AsyncField = ({
  name,
  api,
  searchKey,
  label,
  disabled,
  getOptionLabel,
  addedParams,
  ...props
}) => {
  const {
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext()
  const [fieldValue, setFieldValue] = useState(null)
  const [options, setOptions] = useState([])
  const [params, setParams] = useState({
    params: {
      ...addedParams,
    },
  })

  const defaultValue = getValues(name)

  const flattenErrors = flat(errors)

  const query = useQuery([`${name}-autocomplete`, params], () => api(params), {
    enabled: true,
    keepPreviousData: true,
    onSuccess: (data) => {
      setOptions(data?.data?.data)
    },
  })

  const onChangeTextField = (e) =>
    setParams({
      params: {
        'searches[0][key]': searchKey,
        'searches[0][value]': e.target.value,
        ...addedParams,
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

  return (
    <Autocomplete
      id={`${name}-autocomplete`}
      {...props}
      disabled={disabled}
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
  addedParams,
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
            addedParams={addedParams}
            {...field}
            {...fieldState}
          />
        )
      }}
    />
  )
}

export default AutocompleteField
