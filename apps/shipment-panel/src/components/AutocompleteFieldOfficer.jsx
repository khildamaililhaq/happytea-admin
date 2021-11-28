import { useState, useEffect, Fragment, useMemo, memo } from 'react'
import { Autocomplete, TextField, Typography, Box } from '@mui/material'
import { useQuery } from 'react-query'
import { fieldOfficer as api } from '@api'
import { useFormContext, useWatch } from 'react-hook-form'
import useThrottle from '@lib/useThrottle'
import parse from 'autosuggest-highlight/parse'
import { useLocation } from 'react-router-dom'

function useSegment() {
  const { pathname } = useLocation()
  return pathname?.split?.('/')[3]
}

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
            <Box {...props} key={option?.id}>
              <Typography component="span">
                {parts.map((part, index) => (
                  <span
                    key={`${index + 1}`}
                    style={{
                      fontWeight: part.highlight ? 700 : 400,
                    }}
                  >
                    {part.text}
                  </span>
                ))}
              </Typography>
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

function useHandleChange(setInputValue, setValue, name) {
  const handleChange = useMemo(() => {
    return (...autoCompleteArgs) => {
      const [, value, reason] = autoCompleteArgs
      if (reason === 'clear' && value === null) setInputValue(['', reason])
      setValue(name, value?.id, { shouldTouch: true, shouldValidate: true })
    }
  }, [setInputValue, setValue, name])
  return handleChange
}

function AutocompleteFieldOfficer(props) {
  const segment = useSegment()
  const { name = 'employee_id', label = 'Petugas Lapangan', disabled = false } = props
  const [options, setOptions] = useState([])
  const [[inputValue, inputValueReason], setInputValue] = useState(['', null])
  const [initialData, setInitialData] = useState(false)
  const [query, setQuery] = useState('')
  const throttle = useThrottle()

  const { control, setValue, register } = useFormContext()
  const value = useWatch({ control, name })

  const { ref } = register(name)

  useQuery(
    ['autocomplete', segment, 'field-officer', query],
    async () =>
      api.index({
        params: {
          page: 1,
          limit: 10,
          searches: [
            {
              key: 'name',
              value: query,
            },
          ],
          filters: [
            {
              key: segment,
              value: '',
              where: 'not_has',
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

  useQuery(
    ['autocomplete', segment, 'field-officer', 'initial'],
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
        ref={ref}
        size="small"
        freeSolo
        autoComplete
        options={options}
        filterOptions={(x) => x}
        noOptionsText="Tidak Ada Hasil"
        renderInput={(params) => <TextField {...params} label={label} />}
        onChange={useHandleChange(setInputValue, setValue, name)}
        onInputChange={useHandleInputChange(setInputValue, setOptions, options)}
        value={value}
        inputValue={inputValue}
        renderOption={useRenderOption('name')}
        getOptionLabel={useGetOptionLabel(inputValue)}
        isOptionEqualToValue={useIsOptionEqualToValue('id')}
        disabled={disabled}
      />
    </Fragment>
  )
}

export default memo(AutocompleteFieldOfficer)
