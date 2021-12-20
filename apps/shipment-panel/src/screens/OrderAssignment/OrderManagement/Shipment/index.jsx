/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
/* eslint-disable radix */
import StyledPaper from '@components/StyledPaper'
import { Chip, CircularProgress, Grid, Stack, Typography } from '@mui/material'
import { Box } from '@mui/system'
import React, { useMemo, useState } from 'react'
import { ReactComponent as SanlogLogo } from '@assets/sanlog-svg.svg'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useQuery } from 'react-query'
import { orderManagement as transactionApi } from '@api'
import TableBase from './Table'
import sx from './sx'
import useDoColumns from './useDoColumns'
import Form from './Form'

const Shipment = () => {
  const columns = useDoColumns()
  const { truck_id } = useParams()
  const [shipment, setShipment] = useState()

  const { isLoading, data } = useQuery(
    ['shipment', truck_id],
    () => transactionApi.confirmShipment(truck_id),
    {
      onSuccess: (res) => {
        const { status, data } = res

        if (status === 200) {
          setShipment(data)
        }
      },
    }
  )

  return (
    <Stack>
      <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }} gutterBottom>
        Proses Shipment
      </Typography>
      <Box p={2} display="flex" width="100%" justifyContent="center" alignItems="center">
        {isLoading && <CircularProgress size={24} />}
        {shipment && (
          <StyledPaper sx={sx.container}>
            <Box sx={sx.titleContainer}>
              <SanlogLogo />
              <Stack alignItems="flex-end">
                <Chip label="Nomor Pengiriman" sx={sx.chip} />
                <Typography sx={sx.txShipmentNumber}>SCI-12312323123123</Typography>
              </Stack>
            </Box>

            <Grid container spacing={1} sx={{ marginBottom: 4 }}>
              <Grid item xs={12} sx={12} md={6} lg={6} xl={6}>
                <Typography sx={sx.shipmentMetaTitle}>Customer</Typography>
                <Typography>{shipment?.customer?.name}</Typography>
                <Typography>{shipment?.customer?.address}</Typography>
                <Typography>Tujuan: {shipment?.destination?.name}</Typography>
              </Grid>
              <Grid item xs={12} sx={12} md={6} lg={6} xl={6}>
                <Typography sx={sx.shipmentMetaTitle}>Truk</Typography>
                <Typography>{shipment?.truck?.vin}</Typography>
                <Typography>{shipment?.customer?.name}</Typography>
                <Typography>Jenis Truk: {shipment?.truck?.category}</Typography>
              </Grid>
            </Grid>

            <TableBase columns={columns} data={shipment?.assignments} />

            <Form
              options={
                shipment?.plant_orders || [
                  {
                    assignment_pickup_id: 211,
                    created_at: '2021-12-22T13:24:42.000000Z',
                    created_by: 1,
                    deleted_at: null,
                    deleted_by: null,
                    estimation_qty: 30,
                    id: 305,
                    plant: {
                      address: 'Jl. otoiskandar dinata, karawang',
                      alias: 'P2',
                      code: '1200',
                      created_at: '2021-11-22T11:34:33.000000Z',
                      created_by: 1,
                      customer_id: null,
                      deleted_at: null,
                      deleted_by: null,
                      employee_id: 35,
                      id: 6,
                      is_active: true,
                      lat: '-6.978947',
                      long: '107.58629',
                      name: 'PEGANGSAAN',
                      subdistrict_id: 3273010005,
                      type: 'plant',
                      user_id: 21,
                      plant_id: 6,
                    },
                  },
                ]
              }
            />
          </StyledPaper>
        )}
      </Box>
    </Stack>
  )
}

export default Shipment
