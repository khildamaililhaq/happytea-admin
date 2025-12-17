/* eslint-disable max-len */
import AutocompleteField from '@components/AutocompleteField2'
import { Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { material as plantApi } from '@api'
import { useFormContext } from 'react-hook-form'

const FieldCell = ({ edit, defaultValue, disabled, name }) => {
  const { watch } = useFormContext()
  const label = watch(name) || defaultValue
  return (
    <Fragment>
      <Typography>{label}</Typography>
    </Fragment>
  )
}

const MemoizedFieldCell = memo(FieldCell)

export default MemoizedFieldCell
