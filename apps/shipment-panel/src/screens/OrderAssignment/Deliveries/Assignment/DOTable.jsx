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
import { setPickupsReducer } from '@lib/assignment/reducers'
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
      const doOpen = data?.delivery_order_details
      result[0].p1 = doOpen[0]?.openning_qty || 0
      result[0].p2 = doOpen[1]?.openning_qty || 0
      result[0].p3 = doOpen[2]?.openning_qty || 0
      result[0].p3a = doOpen[3]?.openning_qty || 0
      result[0].p4 = doOpen[4]?.openning_qty || 0
      result[0].p5 = doOpen[5]?.openning_qty || 0

      result[1].p1 = doOpen[0]?.unfill_qty || 0
      result[1].p2 = doOpen[1]?.unfill_qty || 0
      result[1].p3 = doOpen[2]?.unfill_qty || 0
      result[1].p3a = doOpen[3]?.unfill_qty || 0
      result[1].p4 = doOpen[4]?.unfill_qty || 0
      result[1].p5 = doOpen[5]?.unfill_qty || 0

      result[2].p1 = doOpen[0]?.total_qty || 0
      result[2].p2 = doOpen[1]?.total_qty || 0
      result[2].p3 = doOpen[2]?.total_qty || 0
      result[2].p3a = doOpen[3]?.total_qty || 0
      result[2].p4 = doOpen[4]?.total_qty || 0
      result[2].p5 = doOpen[5]?.total_qty || 0
    }

    return result
  }, [data])

  const onSuccess = (res) => {
    if (res.status === 200) {
      const { data } = res

      setData(data)
      dispatch(setDeliveryOrderOpen(data?.delivery_order_details))
      dispatch(setPickupsReducer(data.pickups))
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
