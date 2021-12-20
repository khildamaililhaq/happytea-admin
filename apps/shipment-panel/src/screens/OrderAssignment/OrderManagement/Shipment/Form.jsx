import AutocompleteField from '@components/AutocompleteField2'
import { Button, Grid } from '@mui/material'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { driver as driverApi, orderManagement as transactionApi } from '@api'
import { Box } from '@mui/system'
import { useMutation } from 'react-query'
import { useHistory, useParams } from 'react-router-dom'
import { useSnackbar } from '@sanlog/notistack'
import { LoadingButton } from '@mui/lab'
import PlantField from './PlantField'

const Form = ({ options }) => {
  const { truck_id } = useParams()
  const { enqueueSnackbar } = useSnackbar()
  const history = useHistory()
  const methods = useForm({
    defaultValues: {
      plants: [],
      driver: null,
    },
  })

  const createShipment = useMutation(
    ['createShipment'],
    (data) => transactionApi.createAssignment(data),
    {
      onSuccess: (res) => {
        if (res.status === 200) {
          enqueueSnackbar('Shipment berhasil di proses', { variant: 'success' })
          history.push('/app/order-assignment/order')
        }
      },
      onError: () => {
        enqueueSnackbar('Maaf, Terjadi kesalahan server', { variant: 'error' })
      },
    }
  )

  const onSubmit = (values) => {
    const params = {
      truck_id,
      driver_id: values?.driver?.id,
      plants: values?.plants,
    }

    createShipment.mutate(params)
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <Grid container spacing={1} sx={{ marginTop: 4 }}>
          <Grid item xs={12} sx={12} md={4} lg={4} xl={4}>
            <Box width="50%">
              <AutocompleteField
                name="driver"
                label="Driver"
                api={driverApi.index}
                searchKey="name"
                getOptionLabel={(option) => option.name}
              />
            </Box>
          </Grid>
          <Grid item xs={12} sx={12} md={4} lg={4} xl={4}>
            <Box width="50%">
              <PlantField options={options} />
            </Box>
          </Grid>
          <Grid item xs={12} sx={12} md={4} lg={4} xl={4}>
            <Box display="flex" justifyContent="flex-end">
              <Button
                type="button"
                color="inherit"
                sx={{ marginRight: 2 }}
                disabled={createShipment.isLoading}
              >
                Batal
              </Button>
              <LoadingButton
                type="submit"
                color="success"
                variant="contained"
                disabled={createShipment.isLoading}
                loading={createShipment.isLoading}
              >
                Simpan
              </LoadingButton>
            </Box>
          </Grid>
        </Grid>
      </form>
    </FormProvider>
  )
}

export default Form
