import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { driverRequestAccount as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler4'
import { Stack, Typography } from '@mui/material'
import { Button } from '@sanlog/components'
import { useHistory } from 'react-router'
import path from '@config/path'
import StyledPaper from '@components/StyledPaper'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function CreateNewDriverForm() {
  const history = useHistory()

  const defaultValues = useDefaultValues()

  const mapToDefault = useMapToDefault(defaultValues)

  const resolver = useResolver()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues, resolver })

  const { reset } = methods

  const { id } = useParams()

  const showFn = (_id) => async () => (await api?.show?.(_id))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id, { params: { includes: 'user' } }), {
    onSuccess: (values) => reset(mapToDefault(values)),
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate(id))}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>Tambah Driver Baru</Typography>
        <Stack direction="row" p={2}>
          <StyledPaper>
            <input
              type="text"
              value="create_new_driver"
              name="form_type"
              {...methods.register('form_type')}
              hidden
            />
            <Fields disabled={isLoadingUpdate} />
            <Stack sx={{ p: 2 }} justifyContent="flex-end" direction="row" spacing={2}>
              <Button disableElevation onClick={() => history.push(path.driverRequestAccount)}>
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

const MemoizedComponent = memo(CreateNewDriverForm)

MemoizedComponent.displayName = `${config.name}_CREATE_NEW_DRIVER_FORM`

export default MemoizedComponent
