import { memo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { driverRequestAccount as api, driver } from '@api'
import { Stack, Typography } from '@mui/material'
import { Button } from '@sanlog/components'
import { useHistory, useParams } from 'react-router'
import path from '@config/path'
import StyledPaper from '@components/StyledPaper'
import AutocompleteField from '@components/AutocompleteField'
import useUpdateHandler from '@lib/useUpdateHandler3'
import config from './config'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'

function AssignToDriverForm() {
  const history = useHistory()

  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const { handler: handleUpdate, isLoading } = useUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    { driver_id: defaultValues.driver_id }
  )

  const methods = useForm({ defaultValues: { driver_id: defaultValues.driver_id }, resolver })

  const { id } = useParams()

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate(id))}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>Tambah ke Driver</Typography>
        <Stack direction="row" p={2}>
          <StyledPaper>
            <Stack p={2}>
              <input
                type="text"
                value="assign_to_driver"
                name="form_type"
                {...methods.register('form_type')}
                hidden
              />
              <AutocompleteField
                name="driver_id"
                label="Driver"
                disabled={isLoading}
                api={driver.index}
                searchKey="name"
                getOptionLabel={(option) => option.name}
              />
            </Stack>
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

const MemoizedComponent = memo(AssignToDriverForm)

MemoizedComponent.displayName = `${config.name}_ASSIGN_TO_DRIVER_FORM`

export default memo(MemoizedComponent)
