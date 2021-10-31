/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
import React, { useState, Fragment, useEffect } from 'react'
import TextField from '@mui/material/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import CircularProgress from '@mui/material/CircularProgress'
import { useQuery } from 'react-query'
import { Controller, useFormContext } from 'react-hook-form'
import { Typography } from '@mui/material'

const AsyncField = ({ name, api, searchKey, label, disabled, ...props }) => {
  const {
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext()
  const [fieldValue, setFieldValue] = useState(getValues(name) || null)
  const [options, setOptions] = useState([])
  const [params, setParams] = useState(null)
  const query = useQuery([`${name}-autocomplete`, params], () => api(params), {
    enabled: true,
    keepPreviousData: true,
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
      setValue(name, value.id, { shouldValidate: true })
      setFieldValue(value)
    } else {
      setFieldValue(null)
      setValue(name, '', { shouldValidate: true })
    }
  }

  useEffect(() => {
    if (query.data && getValues(name)) {
      const value = getValues(name)
      setOptions([...query.data?.data?.data, getValues(name)])
      setFieldValue(value)
    } else {
      setOptions(query.data?.data?.data)
    }
  }, [query.data, getValues(name)])

  return (
    <Autocomplete
      id={`${name}-autocomplete`}
      {...props}
      disabled={disabled}
      onChange={onChangeAutocomplete}
      value={fieldValue}
      filterOptions={(x) => x}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      getOptionLabel={(option) => option.name}
      options={options}
      loading={query.isLoading}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          onChange={onChangeTextField}
          size="small"
          disabled={disabled}
          helperText={errors[name] && <Typography color="error">{errors[name].message}</Typography>}
          placeholder="Ketik sesuatu..."
          InputProps={{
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

const AutocompleteField = ({ name, api, searchKey, label, disabled }) => {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        return (
          <AsyncField
            api={api}
            searchKey={searchKey}
            label={label}
            disabled={disabled}
            {...field}
            {...fieldState}
          />
        )
      }}
    />
  )
}

export default AutocompleteField
