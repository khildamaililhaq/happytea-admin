/* eslint-disable array-callback-return */
/* eslint-disable no-unused-vars */
import React from 'react'
import { orderManagement as transactionApi } from '@api'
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
    (data) => transactionApi.updateAssignment(id, data),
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
    const shipment_pickups_attributes = []

    pickups.map((item) => {
      item.pickup_plants.map((pickup_plant) => {
        shipment_pickups_attributes.push({
          id: pickup_plant.id,
          truck_id: item.truck_id,
          plant_id: pickup_plant.plant_id,
          est_qty: pickup_plant.estimation_qty,
          _destroy: item._destroy,
        })
      })
    })

    const params = {
      delivery_order: {
        shipment_pickups_attributes,
      },
    }

    assignmentMutation.mutate(params)
  }

  const result = useQuery(
    ['showAssignment'],
    () => transactionApi.showAssignment(id, { params: { delivery_order_id: do_id } }),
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
