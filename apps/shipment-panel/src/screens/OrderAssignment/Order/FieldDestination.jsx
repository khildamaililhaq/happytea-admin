/* eslint-disable max-len */
import AutocompleteField from '@components/SelectField'
import { Typography } from '@mui/material'
import { memo, Fragment, useState, useEffect } from 'react'
import { enums as plantApi } from '@api'
import { useFormContext } from 'react-hook-form'
import { useQuery } from 'react-query'

const FieldCell = ({ edit, defaultValue, disabled, name }) => {
  const [value, setValue] = useState()
  const { watch } = useFormContext()
  const { data } = useQuery([name], () => plantApi.order_category())
  const label = watch(name) || defaultValue
  useEffect(() => {
    setValue(data?.data[label])
  }, [data, label])
  return (
    <Fragment>
      {edit ? (
        <AutocompleteField
          sx={{ marginTop: 3, width: 150 }}
          name={name}
          label="Varian"
          disabled={disabled}
          api={plantApi.order_category}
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
