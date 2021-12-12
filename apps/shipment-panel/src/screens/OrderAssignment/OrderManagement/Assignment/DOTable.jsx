/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
/* eslint-disable no-plusplus */
import React, { useMemo, useState } from 'react'
import { orderManagement as transactionApi } from '@api'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import TableBase from '@components/TableBase'
import { Stack, Typography } from '@mui/material'
import { useDispatch } from 'react-redux'
import { setDeliveryOrderOpen } from '@lib/assignment/assignmentSlice'
import useDoColumns from './useDoColumns'

const DoTable = () => {
  const { id } = useParams()
  const [data, setData] = useState()
  const dispatch = useDispatch()

  const mappedData = useMemo(() => {
    const result = [
      { description: 'Pembukaan DO' },
      { description: 'Unfill H-1' },
      { description: 'Total' },
    ]

    if (data) {
      const doOpen = data?.delivery_order?.details
      result[0].p1 = doOpen[0]?.estimation_qty || 0
      result[0].p2 = doOpen[1]?.estimation_qty || 0
      result[0].p3 = doOpen[2]?.estimation_qty || 0
      result[0].p3a = doOpen[3]?.estimation_qty || 0
      result[0].p4 = doOpen[4]?.estimation_qty || 0
      result[0].p5 = doOpen[5]?.estimation_qty || 0

      result[1].p1 = 0
      result[1].p2 = 0
      result[1].p3 = 0
      result[1].p3a = 0
      result[1].p4 = 0
      result[1].p5 = 0

      result[2].p1 = result[0].p1 + result[1].p1
      result[2].p2 = result[0].p2 + result[1].p2
      result[2].p3 = result[0].p3 + result[1].p3
      result[2].p3a = result[0].p3a + result[1].p3a
      result[2].p4 = result[0].p4 + result[1].p4
      result[2].p5 = result[0].p5 + result[1].p5
    }

    return result
  }, [data])

  const onSuccess = (res) => {
    const result = res
    if (result.status === 200) {
      const { data } = res
      const orderDetail = []
      data?.delivery_order?.details?.map((item) => orderDetail.push(item))
      dispatch(setDeliveryOrderOpen(orderDetail))
      setData(data)
    }
  }

  useQuery(['deliveryOrderOpen'], () => transactionApi.showAssignment(id), {
    onSuccess,
  })

  const columns = useDoColumns()

  return (
    <Stack>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Data DO
      </Typography>
      <TableBase columns={columns} data={mappedData} />
    </Stack>
  )
}

export default DoTable
