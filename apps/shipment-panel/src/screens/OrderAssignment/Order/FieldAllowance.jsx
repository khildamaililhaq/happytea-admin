/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable max-len */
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
          label="Jumlah"
          width="30px"
          disabled={disabled}
          decimalSeparator="."
          thousandSeparator=","
          registerOptions={{
            required: 'tidak boleh kosong',
          }}
        />
      ) : (
        <ReactNumberFormat
          decimalSeparator="."
          thousandSeparator=","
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
