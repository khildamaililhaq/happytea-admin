/* eslint-disable no-unused-vars */
import AutocompleteField from '@components/AutocompleteField2'
import { Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { lading as api } from '@api'
import { useWatch, useFormContext } from 'react-hook-form'

const Value = (props) => {
  const { control, defaultValue } = useFormContext()
  const { name } = props
  const val = useWatch({ name, defaultValue, control })
  return <Typography>{val}</Typography>
}

const FieldCell = ({ edit, defaultValue, disabled, name }) => {
  return (
    <Fragment>
      {edit ? (
        <AutocompleteField
          name={name}
          label="Jenis Muatan"
          disabled={disabled}
          api={api.index}
          searchKey="name"
          rules={{}}
          getOptionLabel={(option) => option.name}
        />
      ) : (
        <Value name={`${name}.name`} defaultValue={defaultValue?.name ?? ''} />
      )}
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
