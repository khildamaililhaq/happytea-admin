import { Typography, TextField } from '@mui/material'
import { memo, Fragment } from 'react'

const FieldCell = (...[cellProps]) => {
  const rowValues = cellProps?.cell?.row?.original
  const _editing = rowValues?._editing
  const _form = rowValues?._form
  const id = cellProps?.column?.id
  const destroy = rowValues?._destroy
  const value = _form?.[id] ?? ''
  const displayValue = id === 'password' ? '*****' : rowValues?.[id]

  return (
    <Fragment>
      {_editing ? (
        <TextField
          size="small"
          onChange={rowValues?.handleChange(cellProps)}
          value={value}
          inputProps={{ spellCheck: false }}
        />
      ) : (
        <Typography sx={{ ...(destroy ? { color: 'error.main' } : {}) }}>{displayValue}</Typography>
      )}
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
