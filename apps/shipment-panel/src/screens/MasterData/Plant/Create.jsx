/* eslint-disable no-unused-vars */
import { memo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import { plant as api } from '@api'
import useCreateHandler from '@lib/useCreateHandler2'
import LonLatPicker from '@components/LonLatPicker'
import { Stack } from '@mui/material'
import { Button } from '@sanlog/components'
import { useHistory } from 'react-router'
import { Box } from '@mui/system'
import path from '@config/path'
import config from './config'
import Fields from './Fields'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'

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

function Create() {
  const history = useHistory()
  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })
  //
  const { handler: handleUpdate, ...mutation } = useCreateHandler(
    async (...[_data, _config]) => {
      const result = await api?.create(_data, _config)
      return result
    },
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
          <Box sx={mapStyles}>
            <LonLatPicker longName="long" latName="lat" height="100%" />
          </Box>
          <Box sx={paperStyles}>
            <Fields disabled={isLoading} />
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

const MemoizedCreate = memo(Create)

MemoizedCreate.displayName = `${config.name}_CREATE`

export default memo(MemoizedCreate)
