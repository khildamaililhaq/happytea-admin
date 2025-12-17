/* eslint-disable array-callback-return */
import { orderManagement as api } from '@api'
// import ShipmentTimeline from '@components/ShipmentTimeline'
import Title from '@components/Title'
import { CircularProgress, Stack } from '@mui/material'
import TableBase from '@components/TableBase'
// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react'
import { useQuery } from 'react-query'
import CreateButton from './CreateButton'
import ShipmentInfoContainer from './InfoContainer'
import useColumns from './useItemColumns'
import usePaymentColumns from './usePaymentColumns'
import config from './config'

const Edit = (props) => {
  const columns = useColumns()
  const paymentColumns = usePaymentColumns()
  const {
    match: {
      params: { id },
    },
  } = props

  const [data, setData] = useState()

  const shipment = useQuery([config.name, id], () => api.show(id), {
    enabled: id && true,
    onSuccess: (res) => {
      setData(res?.data)
    },
  })

  return shipment.isLoading ? (
    <Stack alignItems="center" justifyContent="center" height="100%" width="100%" position="fixed">
      <CircularProgress size={20} marginRight="260px" />
    </Stack>
  ) : (
    <Stack p={4}>
      <Title title="Detail Order" />
      <ShipmentInfoContainer
        number={data?.number}
        data={data}
        customer={data?.customer}
        destination={data?.destination}
        driver={data?.driver}
      >
        <Stack direction="row" marginTop={5}>
          <Stack flex={1} marginRight={1}>
            <Title title="Varian Pesanan" />
            <TableBase columns={columns} data={data?.items} />
          </Stack>
        </Stack>
        <Stack direction="row" marginTop={5}>
          <Stack flex={1} marginRight={1}>
            <Title title="Pembayaran" />
            <CreateButton label="Lakukan Pembayaran" disabled={data?.is_paid} />
            <TableBase columns={paymentColumns} data={data?.incomes} />
          </Stack>
        </Stack>
      </ShipmentInfoContainer>
    </Stack>
  )
}

export default Edit
