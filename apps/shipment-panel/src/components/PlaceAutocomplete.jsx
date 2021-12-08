/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
import env from '@config/env'
import { Search } from '@mui/icons-material'
import { Autocomplete, InputAdornment, Paper, TextField } from '@mui/material'
import axios from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'

const searchSx = {
  paper: {
    display: 'flex',
    alignItems: 'center',
    margin: (theme) => theme.spacing(1),
    width: '80%',
    paddingTop: (theme) => theme.spacing(1),
    paddingBottom: (theme) => theme.spacing(1),
    paddingLeft: (theme) => theme.spacing(2),
    paddingRight: (theme) => theme.spacing(2),
    position: 'absolute',
    zIndex: 1,
  },
  autocomplete: {
    width: '100%',
  },
  textField: {
    underline: {
      '&&&:before': {
        borderBottom: 'none',
      },
      '&&:after': {
        borderBottom: 'none',
      },
    },
  },
}

const PLACE_URL = 'https://api.mapbox.com/geocoding/v5'
const placeApi = (search) =>
  axios.get(`${PLACE_URL}/mapbox.places/${search}.json`, {
    params: {
      access_token: env.MAPBOX_API_ACCESS_TOKEN,
    },
  })

const PlaceAutocomplete = ({ onChange }) => {
  const [options, setOptions] = useState([])
  const [value, setValue] = useState()

  const query = useQuery(['place-autocomplete', value], () => placeApi(value), {
    onSuccess: (res) => {
      setOptions(res?.data?.features)
    },
  })

  const onChangeAutocomplete = (e, value, reason) => {
    if (reason === 'selectOption') {
      onChange(value)
    } else {
      onChange(null)
    }
  }
  const getOptionLabel = (option) => option?.place_name

  return (
    <Paper sx={searchSx.paper}>
      <Autocomplete
        onChange={onChangeAutocomplete}
        filterOptions={(x) => x}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={getOptionLabel}
        options={options}
        loading={query.isLoading}
        sx={searchSx.autocomplete}
        renderInput={(params) => (
          <TextField
            {...params}
            sx={searchSx.textField}
            size="small"
            onChange={(e) => setValue(e?.target?.value)}
            placeholder="Cari Lokasi / Daerah"
            variant="standard"
            InputProps={{
              ...params.InputProps,
              disableUnderline: true,
            }}
            fullWidth
          />
        )}
      />
    </Paper>
  )
}

export default PlaceAutocomplete
