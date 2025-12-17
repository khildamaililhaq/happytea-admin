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
      <TextFieldNumber
        name={name}
        label="Jumlah"
        disabled={disabled}
        decimalSeparator="."
        thousandSeparator=","
        prefix="Rp. "
        registerOptions={{
          required: 'tidak boleh kosong',
        }}
      />
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
