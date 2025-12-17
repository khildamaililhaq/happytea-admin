import { memo, Fragment } from 'react'
import TextFieldNumber from '@components/TextFieldNumber'
import { useFormContext } from 'react-hook-form'
import ReactNumberFormat from 'react-number-format'

const FieldCell = ({ edit = true, name, defaultValue, disabled }) => {
  const { watch } = useFormContext()
  const label = watch(name) || defaultValue

  return (
    <Fragment>
      {edit ? (
        <TextFieldNumber
          name={name}
          label="Unit"
          disabled={disabled}
          decimalSeparator="."
          thousandSeparator=","
          prefix=""
          registerOptions={{
            required: 'tidak boleh kosong',
          }}
        />
      ) : (
        <ReactNumberFormat
          decimalSeparator="."
          thousandSeparator=","
          suffix=" Unit"
          value={label}
          displayType="text"
          style={{ fontWeight: 'normal' }}
        />
      )}
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
