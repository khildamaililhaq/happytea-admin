import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import { useFormContext } from 'react-hook-form'

const FieldCell = ({ edit = true, name, defaultValue, disabled }) => {
  const { watch } = useFormContext()
  const value = watch(name) || defaultValue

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
          registerOptions={{
            required: 'tidak boleh kosong',
          }}
        />
      ) : (
        <Fragment>{value}</Fragment>
      )}
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
