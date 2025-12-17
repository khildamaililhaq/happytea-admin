/* eslint-disable max-len */
import AutocompleteField from '@components/AutocompleteField2'
import { Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { destination as destinationApi } from '@api'
import { useFormContext } from 'react-hook-form'

const FieldDestination = ({ edit = true, name, defaultValue, disabled }) => {
  const { watch } = useFormContext()
  const label = watch(name)?.name || defaultValue?.name
  return (
    <Fragment>
      {edit ? (
        <AutocompleteField
          name={name}
          label="Tujuan Akhir"
          disabled={disabled}
          api={destinationApi.index}
          searchKey="name"
          getOptionLabel={(option) => option.name}
          rules={{ required: 'tidak boleh kosong' }}
        />
      ) : (
        <Typography>{label}</Typography>
      )}
    </Fragment>
  )
}

const MemoizedFieldDestination = memo(FieldDestination)

export default MemoizedFieldDestination
