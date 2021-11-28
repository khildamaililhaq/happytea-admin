import { memo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import { fieldOfficer as api } from '@api'
import useCreateHandler from '@lib/useCreateHandler'
import { Stack } from '@mui/material'
import { Button } from '@sanlog/components'
import { useHistory } from 'react-router'
import path from '@config/path'
import StyledPaper from '@components/StyledPaper'
import config from './config'
import Fields from './Fields'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'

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
              <Button disableElevation onClick={() => history.push(path.masterFieldOfficer)}>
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

const MemoizedCreate = memo(Create)

MemoizedCreate.displayName = `${config.name}_CREATE`

export default memo(MemoizedCreate)
