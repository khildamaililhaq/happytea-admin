/* eslint-disable max-len */
import AutocompleteField from '@components/SelectField'
import { Typography } from '@mui/material'
import { memo, Fragment, useEffect, useState } from 'react'
import { enums as plantApi } from '@api'
import { useFormContext } from 'react-hook-form'
import { useQuery } from 'react-query'

const FieldCell = ({ edit, defaultValue, disabled, name }) => {
  const [value, setValue] = useState()
  const { watch } = useFormContext()
  const label = watch(name) || defaultValue
  const { data } = useQuery([], () => plantApi.variant())
  useEffect(() => {
    setValue(data?.data[label])
  }, [data, label])

  return (
    <Fragment>
      {edit ? (
        <AutocompleteField
          sx={{ marginTop: 3 }}
          name={name}
          label="Varian"
          disabled={disabled}
          api={plantApi.variant}
          rules={{ required: 'tidak boleh kosong' }}
        />
      ) : (
        <Typography>{value}</Typography>
      )}
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
