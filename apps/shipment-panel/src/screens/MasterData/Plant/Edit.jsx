import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { plant as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler2'
import LonLatPicker from '@components/LonLatPicker'
import { Stack } from '@mui/material'
import { Button } from '@sanlog/components'
import { useHistory } from 'react-router'
import { Box } from '@mui/system'
import path from '@config/path'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

const paperStyles = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  borderRadius: '16px',
  backgroundColor: 'white',
  boxShadow: '0px 16px 32px -4px rgba(145, 158, 171, 0.24), 0px 0px 2px rgba(145, 158, 171, 0.24)',
}

const mapStyles = {
  width: '374px',
  backgroundColor: 'white',
  marginRight: 1,
  boxShadow: '0px 16px 32px -4px rgba(145, 158, 171, 0.24), 0px 0px 2px rgba(145, 158, 171, 0.24)',
}

function Edit() {
  //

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

  const showFn = (_id, _config) => async () => {
    let res = await api?.show?.(_id, _config)
    res = res?.data ?? null
    res.ladings = res?.ladings?.map?.((lading) => lading?.id) ?? []
    return res
  }

  useQuery(
    [config.name, 'show', { id }],
    showFn(id, {
      params: { includes: 'ladings' },
    }),
    {
      onSuccess: (values) => reset(mapToDefault(values)),
    }
  )

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate(id))}>
        <Stack direction="row" p={2}>
          <Box sx={mapStyles}>
            <LonLatPicker longName="long" latName="lat" height="100%" />
          </Box>
          <Box sx={paperStyles}>
            <Fields disabled={isLoadingUpdate} />
            <Stack sx={{ p: 2 }} justifyContent="flex-end" direction="row" spacing={2}>
              <Button disableElevation onClick={() => history.push(path.masterPlant)}>
                Batal
              </Button>
              <Button color="primary" variant="contained" disableElevation type="submit">
                Simpan
              </Button>
            </Stack>
          </Box>
        </Stack>
      </form>
    </FormProvider>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
