/* eslint-disable no-unused-vars */
import { Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import { useWatch, useFormContext } from 'react-hook-form'

const Value = (props) => {
  const { name, defaultValue } = props
  const { control } = useFormContext()
  const val = useWatch({ name, control })
  return <Typography>{val}</Typography>
}

const FieldCell = ({ edit = true, name, defaultValue, disabled }) => {
  return (
    <Fragment>
      {edit ? (
        <TextField
          name={name}
          label="Catatan"
          disabled={disabled}
          decimalSeparator="."
          thousandSeparator=","
          prefix=""
          sx={{ width: '250px' }}
          registerOptions={{}}
        />
      ) : (
        <Value name={name} defaultValue={defaultValue} />
      )}
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
