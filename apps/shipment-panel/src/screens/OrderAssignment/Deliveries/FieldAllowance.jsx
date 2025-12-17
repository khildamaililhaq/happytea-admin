/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable max-len */
import { memo, Fragment } from 'react'
import TextFieldNumber from '@components/TextFieldNumber'

const FieldCell = ({ name, disabled }) => {

  return (
    <Fragment>
      <TextFieldNumber
        name={name}
        label="Jumlah"
        disabled={disabled}
        decimalSeparator="."
        thousandSeparator=","
        registerOptions={{
          required: 'tidak boleh kosong',
        }}
      />
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
