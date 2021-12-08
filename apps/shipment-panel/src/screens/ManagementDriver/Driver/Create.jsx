import { memo, useMemo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { driver as api } from '@api'
import { Stack, Typography } from '@mui/material'
import StyledPaper from '@components/StyledPaper'
import useCreateHandler from '@lib/useCreateHandler'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import FormActionButton from '@components/FormActionButton'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function Create() {
  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })
  //
  const { handler: handleCreate, ...mutation } = useCreateHandler(
    api?.create,
    `Anda Akan Menyimpan ${config.title}`,
    defaultValues
  )

  const submitHandler = useMemo(
    () => (value) => {
      const { user, ...formValue } = value
      formValue['user.name'] = user.name
      formValue['user.phone_number'] = user.phone_number
      formValue['user.imei'] = user.imei
      formValue['user.email'] = user.email
      const handler = handleCreate()
      handler(formValue)
    },
    [handleCreate]
  )

  const { isSuccess, isLoading, data } = mutation

  const id = data?.data?.id

  useAfterSuccesCreate(isSuccess, id)

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(submitHandler)}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>Tambah {config.title}</Typography>
        <Stack direction="row" p={2}>
          <StyledPaper>
            <Fields disabled={isLoading} />
            <FormActionButton />
          </StyledPaper>
        </Stack>
      </form>
    </FormProvider>
  )
}

const MemoizedComponent = memo(Create)

MemoizedComponent.displayName = `${config.name}_CREATE_NEW_DRIVER_FORM`

export default MemoizedComponent
