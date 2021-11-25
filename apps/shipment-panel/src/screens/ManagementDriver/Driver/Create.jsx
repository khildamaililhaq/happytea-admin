import { memo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { driver as api } from '@api'
import { Stack } from '@mui/material'
import { Button } from '@sanlog/components'
import { useHistory } from 'react-router'
import path from '@config/path'
import StyledPaper from '@components/StyledPaper'
import useCreateHandler from '@lib/useCreateHandler'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function Create() {
  const history = useHistory()
  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })
  //
  const { handler: handleUpdate, ...mutation } = useCreateHandler(
    api?.create,
    `Anda Akan Menyimpan ${config.title}`,
    defaultValues
  )

  const { isSuccess, isLoading, data } = mutation

  const id = data?.data?.id

  useAfterSuccesCreate(isSuccess, id)

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate())}>
        <Stack direction="row" p={2}>
          <StyledPaper>
            <Fields disabled={isLoading} />
            <Stack sx={{ p: 2 }} justifyContent="flex-end" direction="row" spacing={2}>
              <Button disableElevation onClick={() => history.push(path.masterDriver)}>
                Batal
              </Button>
              <Button color="primary" variant="contained" disableElevation type="submit">
                Simpan
              </Button>
            </Stack>
          </StyledPaper>
        </Stack>
      </form>
    </FormProvider>
  )
}

const MemoizedComponent = memo(Create)

MemoizedComponent.displayName = `${config.name}_CREATE_NEW_DRIVER_FORM`

export default MemoizedComponent
