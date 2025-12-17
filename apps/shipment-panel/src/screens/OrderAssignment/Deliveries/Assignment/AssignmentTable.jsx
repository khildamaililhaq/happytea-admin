/* eslint-disable array-callback-return */
/* eslint-disable no-unused-vars */
import React from 'react'
import { delivery as transactionApi } from '@api'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setPickups } from '@lib/assignment/assignmentSlice'
import { Stack } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { useSnackbar } from '@sanlog/notistack'
import NestedFields from './NestedTable/NestedFields'

const AssignmentTable = () => {
  const { do_id, id } = useParams()
  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { pickups } = useSelector((state) => state.assignment)
  const { enqueueSnackbar } = useSnackbar()

  const assignmentMutation = useMutation(
    ['updateAssignment', id],
    (data) => transactionApi.update(id, data),
    {
      onSuccess: (res) => {
        if (res.status === 200) {
          enqueueSnackbar('Berhasil disimpan', { variant: 'success' })
          queryClient.invalidateQueries('queueTruck')
          queryClient.invalidateQueries('showAssignment')
          queryClient.invalidateQueries('deliveryOrderOpen')
        }
      },
    }
  )

  const updateShipment = () => {
    const delivery_items_attributes = []

    pickups.map((item) => {
      delivery_items_attributes.push({
        id: item.id,
        order_item_id: item.order_item_id,
        qty: item?.qty,
        _destroy: item._destroy,
      })
    })

    const params = {
      delivery_items_attributes,
    }

    assignmentMutation.mutate(params)
  }

  const result = useQuery(
    ['showAssignment'],
    () => transactionApi.show(id, { params: { delivery_order_id: do_id } }),
    {
      enabled: true,
      onSuccess: (res) => {
        const { status, data } = res

        if (status === 200) {
          dispatch(setPickups(data))
        }
      },
    }
  )

  return (
    <Stack display="flex">
      <NestedFields loading={result.isLoading} refetch={result.refetch} />
      <LoadingButton
        sx={{
          width: 100,
          margin: 2,
          alignSelf: 'flex-end',
        }}
        variant="contained"
        color="success"
        onClick={updateShipment}
        loading={assignmentMutation.isLoading}
      >
        Simpan
      </LoadingButton>
    </Stack>
  )
}

export default AssignmentTable
