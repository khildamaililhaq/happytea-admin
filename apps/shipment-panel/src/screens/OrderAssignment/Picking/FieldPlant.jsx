/* eslint-disable max-len */
import AutocompleteField from '@components/AutocompleteField2'
import { Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { plant as plantApi } from '@api'
import { useFormContext } from 'react-hook-form'

const FieldCell = ({ edit, defaultValue, disabled, name }) => {
  const { watch } = useFormContext()
  const label = watch(name)?.name || defaultValue?.name
  return (
    <Fragment>
      {!edit ? (
        <AutocompleteField
          name={name}
          label="Nama Plant"
          disabled={disabled}
          api={plantApi.index}
          searchKey="name"
          rules={{ required: 'tidak boleh kosong' }}
          getOptionLabel={(option) => option.name}
        />
      ) : (
        <Typography>{label}</Typography>
      )}
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
