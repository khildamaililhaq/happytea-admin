/* eslint-disable no-unused-vars */
import { useState, useEffect, Fragment, useMemo, memo } from 'react'
import { Autocomplete, TextField, Typography, Stack, Box } from '@mui/material'
import { useQuery } from 'react-query'
import { subdistrict as api } from '@api'
import { useFormContext, useWatch, useFormState } from 'react-hook-form'
import useThrottle from '@lib/useThrottle'
import parse from 'autosuggest-highlight/parse'
import flat from 'flat'

function useGetOptionLabel(inputValue) {
  const getOptionLabel = useMemo(() => (option) => option?.name || `${inputValue}`, [inputValue])
  return getOptionLabel
}

function useIsOptionEqualToValue(name) {
  return useMemo(
    () => (option, value) => {
      return option?.[name] === value
    },
    [name]
  )
}

function useRenderOption(name) {
  return useMemo(
    () =>
      (...args) => {
        const [props, option, { inputValue }] = args
        const matches = []

        const inputValueIndex = option?.[name]
          ?.toLowerCase?.()
          ?.indexOf?.(inputValue?.toLowerCase?.())

        if (inputValueIndex !== -1) {
          matches?.push?.([inputValueIndex, inputValueIndex + inputValue?.length])
        }

        const parts = parse(option?.[name], matches)
        return (
          <Fragment>
            <Box
              {...props}
              key={option?.id}
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.15)',
              }}
            >
              <Box>
                <Typography sx={{ fontWeight: '600' }}>{option?.name}</Typography>
                <Typography component="span" sx={{ color: 'rgba(0, 0, 0, 0.5)' }}>
                  {parts.map((part, index) => (
                    <Typography
                      component="span"
                      key={`${index + 1}`}
                      style={{
                        ...(part.highlight ? { color: 'red' } : {}),
                      }}
                    >
                      {part.text}
                    </Typography>
                  ))}
                </Typography>
              </Box>
            </Box>
          </Fragment>
        )
      },
    [name]
  )
}

function useHandleInputChange(setInputValue, setOptions, options) {
  const handleInputChange = useMemo(() => {
    return (...[, newInputValue, reason]) => {
      if (reason === 'clear') setOptions([])

      if (reason === 'reset') {
        setOptions(options?.filter?.((option) => option.name === newInputValue))
      }

      setInputValue([newInputValue, reason])
    }
  }, [setInputValue, setOptions, options])
  return handleInputChange
}

function useHandleChange(setInputValue, setValue, name, setOptions) {
  const handleChange = useMemo(() => {
    return (...autoCompleteArgs) => {
      const [, value, reason, option] = autoCompleteArgs
      if (reason === 'clear' && value === null) setInputValue(['', reason])
      setValue(name, value?.id, { shouldTouch: true, shouldValidate: true })
      setOptions((prev) => prev.filter((opt) => opt.id === value?.id))
    }
  }, [setInputValue, setValue, name, setOptions])
  return handleChange
}

function FieldSubDistrict(props) {
  const { name = 'subdistrict_id', label = 'Kelurahan' } = props
  const [options, setOptions] = useState([])
  const [[inputValue, inputValueReason], setInputValue] = useState(['', null])
  const [initialData, setInitialData] = useState(false)
  const { errors } = useFormState()
  const flattenErrors = flat(errors)
  const [query, setQuery] = useState('')
  const throttle = useThrottle()

  const { control, setValue, register } = useFormContext()
  const value = useWatch({ control, name })

  const { ref } = register(name)

  const { isLoading } = useQuery(
    ['autocomplete', 'subdistrict', query],
    async () =>
      api.index({
        params: {
          page: 1,
          limit: 10,
          searches: [
            {
              key: 'keyword',
              value: query,
            },
          ],
        },
      }),
    {
      enabled: query.length > 0,
      onSuccess: (e) => {
        setOptions(e?.data?.data)
      },
    }
  )

  const { isLoading: isLoadingInitial } = useQuery(
    ['autocomplete', 'subdistrict', 'initial'],
    async () =>
      api.index({
        params: {
          page: 1,
          limit: 1,
          filters: [
            {
              key: 'id',
              value,
            },
          ],
        },
      }),
    {
      onSuccess: (e) => {
        setInitialData(true)
        setOptions(e?.data?.data)
        setInputValue([e?.data?.data?.[0]?.name, 'init'])
      },
      enabled: !initialData && !!value,
    }
  )

  useEffect(() => {
    let active = true
    throttle(inputValue, () => {
      if (active) {
        if (inputValue && inputValueReason === 'input') setQuery(inputValue)
        else setQuery('')
      }
    })
    return () => {
      active = false
    }
  }, [inputValue, throttle, setQuery, inputValueReason])

  return (
    <Fragment>
      <Autocomplete
        loading={isLoadingInitial || isLoading}
        ref={ref}
        size="small"
        freeSolo // ? test on next
        autoComplete
        options={options}
        filterOptions={(x) => x}
        noOptionsText={inputValue.length > 0 ? 'Tidak Ada Hasil' : 'Ketik Untuk Mencari'}
        renderInput={(params) => {
          const handleTextFieldChange = (e) => {
            const _e = e
            const regex = /[^a-zA-Z0-9\s]+/
            let _input_value = _e?.target?.value ?? ''
            _input_value = !_input_value.match?.(regex) ? _input_value : inputValue
            _e.target.value = _input_value
            params.inputProps.onChange(_e)
          }
          return (
            <TextField
              {...params}
              inputProps={{
                ...params.inputProps,
                onChange: handleTextFieldChange,
              }}
              helperText={
                flattenErrors[`${name}.message`] ?? <Fragment>Pilih Dari Hasil Pencarian</Fragment>
              }
              error={flattenErrors[`${name}.message`]}
              label={`${label}`}
            />
          )
        }}
        onChange={useHandleChange(setInputValue, setValue, name, setOptions)}
        onInputChange={useHandleInputChange(setInputValue, setOptions, options)}
        value={value}
        inputValue={inputValue}
        renderOption={useRenderOption('keyword')}
        getOptionLabel={useGetOptionLabel(inputValue)}
        isOptionEqualToValue={useIsOptionEqualToValue('id')}
      />
    </Fragment>
  )
}

export default memo(FieldSubDistrict)
