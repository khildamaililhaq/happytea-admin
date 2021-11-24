import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { driver as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler'
import { Stack } from '@mui/material'
import { Button } from '@sanlog/components'
import { useHistory } from 'react-router'
import path from '@config/path'
import StyledPaper from '@components/StyledPaper'
import flat from 'flat'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function Edit() {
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

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      const mapped = mapToDefault(flat(values))
      reset(flat.unflatten(mapped))
    },
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate(id))}>
        <Stack direction="row" p={2}>
          <StyledPaper>
            <Fields disabled={isLoadingUpdate} />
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

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
