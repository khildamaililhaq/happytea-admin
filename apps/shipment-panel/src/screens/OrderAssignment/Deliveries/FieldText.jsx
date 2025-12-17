/* eslint-disable max-len */
import { Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { useFormContext } from 'react-hook-form'

const FieldCell = ({ defaultValue, name }) => {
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
