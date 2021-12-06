/* eslint-disable max-len */
import { Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { plant as plantApi } from '@api'
import { useFormContext } from 'react-hook-form'
import FieldDependentAutocomplete from './FieldDependentAutocomplete'

const FieldCell = ({ edit, defaultValue, disabled, name, Header, ...props }) => {
  const { watch } = useFormContext()
  const { nestedFieldName, index, columns } = props
  const label = watch(name)?.name || defaultValue?.name
  const fieldReference = `${nestedFieldName}.${index}.${columns[0].accessor}`

  return (
    <Fragment>
      {edit ? (
        <FieldDependentAutocomplete
          name={name}
          label={Header}
          disabled={disabled}
          api={plantApi.index}
          fieldReference={fieldReference}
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
