/* eslint-disable no-unused-vars */
import { Stack, IconButton, Tooltip } from '@mui/material'
import { memo, Fragment, useContext } from 'react'
import { Check as CheckIcon, Close as CloseIcon } from '@mui/icons-material'
import EditIcon from '@mui/icons-material/Edit'
import TrashIcon from '@mui/icons-material/Delete'
import { useFormContext } from 'react-hook-form'
import context from './context'

const ActionCell = (props) => {
  const { handleRemove, index, edit, setEdit, nestedFieldName, columns, setHidden } = props
  const { trigger, setValue, watch } = useFormContext()
  const { setRowEditing, isAdd, setAdd } = useContext(context)

  const fieldName = {
    ID: `${nestedFieldName}.${index}.id`,
    PLANT: `${nestedFieldName}.${index}.${columns[0].accessor}`,
    LADING: `${nestedFieldName}.${index}.${columns[1].accessor}`,
    ESTIMATION_QTY: `${nestedFieldName}.${index}.${columns[2].accessor}`,
    NOTES: `${nestedFieldName}.${index}.${columns[3].accessor}`,
    DESTROY: `${nestedFieldName}.${index}._destroy`,
  }

  const isClientDestroy = watch(fieldName.ID) === ''
  const isApiDestroy = watch(fieldName.ID) !== '' && !isClientDestroy

  const handleFieldSave = async () => {
    const success = await trigger([fieldName.PLANT, fieldName.DESTINATION, fieldName.COST])

    if (success) {
      setAdd(false)
      setRowEditing(false)
      setEdit(false)
    }
  }

  const handleFieldCancel = () => {
    if (isAdd) {
      setRowEditing(false)
      setEdit(false)
      handleRemove(index)
      setAdd(false)
    } else {
      setRowEditing(false)
      setEdit(false)
    }
  }

  const handleFieldEdit = () => {
    setRowEditing(true)
    setEdit(true)
  }

  const handleFieldRemove = () => {
    if (isApiDestroy) {
      setValue(fieldName.DESTROY, true, { shouldValidate: true })
      setHidden(true)
    } else if (isClientDestroy) {
      setRowEditing(false)
      setEdit(false)
      handleRemove(index)
    } else {
      setRowEditing(false)
      setEdit(false)
    }
  }

  return (
    <Fragment>
      <Stack direction="row" spacing={0.5} justifyContent="flex-end">
        {/* {edit && (
          <Fragment>
            <Tooltip title="simpan">
              <IconButton size="large" onClick={handleFieldSave}>
                <CheckIcon color="success" />
              </IconButton>
            </Tooltip>
            <Tooltip title="batal">
              <IconButton size="large" onClick={handleFieldCancel}>
                <CloseIcon color="warning" />
              </IconButton>
            </Tooltip>
          </Fragment>
        )}
        {!edit && (
          <Fragment>
            <Tooltip title="ubah">
              <IconButton size="large" onClick={handleFieldEdit}>
                <EditIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="hapus">
              <IconButton size="large" onClick={handleFieldRemove}>
                <TrashIcon />
              </IconButton>
            </Tooltip>
          </Fragment>
        )} */}
      </Stack>
    </Fragment>
  )
}

export default memo(ActionCell)
