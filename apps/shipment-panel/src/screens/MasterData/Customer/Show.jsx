/* eslint-disable array-callback-return */
import { customer as api } from '@api'
// import ShipmentTimeline from '@components/ShipmentTimeline'
import Title from '@components/Title'
import { CircularProgress, Stack } from '@mui/material'
// import TableBase from '@components/TableBase'
// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react'
import { useQuery } from 'react-query'
import ShipmentInfoContainer from './ShowContainer'
// import useColumns from './useItemColumns'
import config from './config'

const Edit = (props) => {
//   const columns = useColumns()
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
      <Title title="Detail Customer" />
      <ShipmentInfoContainer data={data}>
        <Stack direction="row" marginTop={5}>
          <Stack flex={1} marginRight={1}>
            <Title title="Varian Pesanan" />
            {/* <TableBase columns={columns} data={data?.items} /> */}
          </Stack>
        </Stack>
      </ShipmentInfoContainer>
    </Stack>
  )
}

export default Edit
