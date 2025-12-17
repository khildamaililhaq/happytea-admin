import { Fragment, memo } from 'react'
import { OutlinedInput, IconButton } from '@mui/material'
import ClearIcon from '@mui/icons-material/Clear'
import useSearch from '@lib/useSearch'

const sx = {
  outlinedInput: {
    borderRadius: 4,
  },
}

function Search() {
  const { handleChange, handleClear, input_value } = useSearch('number')

  return (
    <Fragment>
      <OutlinedInput
        sx={sx.outlinedInput}
        inputProps={{
          autoComplete: 'off',
          spellCheck: 'false',
        }}
        placeholder="Cari Nomor"
        onChange={handleChange}
        value={input_value}
        endAdornment={
          <IconButton size="small" onClick={handleClear}>
            <ClearIcon fontSize="small" />
          </IconButton>
        }
      />
    </Fragment>
  )
}

export default memo(Search)
