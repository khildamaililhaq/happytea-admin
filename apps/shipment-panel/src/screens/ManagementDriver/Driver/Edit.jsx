import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { driver as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler'
import { Stack, Typography } from '@mui/material'
import StyledPaper from '@components/StyledPaper'
import flat from 'flat'
import FormActionButton from '@components/FormActionButton'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function Edit() {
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

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      const _values = values
      _values.tms_active = !!values.tms_active
      const mapped = mapToDefault(flat(_values))
      reset(flat.unflatten(mapped))
    },
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate(id))}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>Ubah {config.title}</Typography>
        <Stack direction="row" p={2}>
          <StyledPaper>
            <Fields disabled={isLoadingUpdate} />
            <FormActionButton />
          </StyledPaper>
        </Stack>
      </form>
    </FormProvider>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
