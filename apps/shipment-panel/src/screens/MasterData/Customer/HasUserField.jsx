import { FormGroup, FormControlLabel, Checkbox, Grid } from '@mui/material'
import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useWatch, useFormContext } from 'react-hook-form'
import { useMutation, useQueryClient } from 'react-query'
import useConfirm from '@lib/useConfirm'
import { employee as employeeApi } from '@api'
import config from './config'

function useUpdateHandler(title) {
  const queryClient = useQueryClient()
  const fn = async ({ id }) => {
    const res = await employeeApi.patch(id, {
      user: {
        _destroy: true,
      },
    })
    return res
  }

  const { id } = useParams()

  const mutation = useMutation(fn, {
    onSuccess: () => {
      queryClient.invalidateQueries([config.name, 'show', { id }])
    },
  })

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

function HasUserField(props) {
  const { id } = useParams()

  const { disabled } = props

  const name = 'has_user'
  const { control, register, setValue, getValues } = useFormContext()
  const value = useWatch({ name, control })
  const { ref } = register(name)

  const { handler: handleUpdate } = useUpdateHandler('Data Akun Akan Terhapus')

  const handler = handleUpdate(id)

  const handleClick = useMemo(
    () => async () => {
      const user_id = getValues('user.id')
      if (value && user_id) {
        await handler()
      } else {
        setValue(name, !value)
      }
    },
    [getValues, handler, setValue, value]
  )

  return (
    <Grid xs={12} item>
      <FormGroup>
        <FormControlLabel
          control={
            <Checkbox inputRef={ref} onChange={handleClick} checked={!!value} disabled={disabled} />
          }
          label="Akses Login Akun"
        />
      </FormGroup>
    </Grid>
  )
}

export default HasUserField
