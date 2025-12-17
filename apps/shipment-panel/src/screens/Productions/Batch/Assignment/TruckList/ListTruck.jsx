/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable array-callback-return */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
import { orderManagement as transactionApi } from '@api'
import { setTrucks } from '@lib/assignment/assignmentSlice'
import { CircularProgress, List, ListItem, Typography } from '@mui/material'
import React, { useCallback, useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { useDispatch, useSelector } from 'react-redux'
import Item from './Item'

const sx = {
  list: {
    overflowY: 'auto',
    height: 500,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  loader: {
    display: 'flex',
    justifyContent: 'center',
  },
}

const ListTruck = ({ id, key, params, setCount }) => {
  const { trucks } = useSelector((state) => state.assignment)
  const dispatch = useDispatch()
  const { isLoading, isFetching } = useQuery(
    ['queueTruck', params],
    () => transactionApi.listQueueTruck(id, '', { params }),
    {
      onSuccess: (res) => {
        if (res.status === 200) {
          dispatch(setTrucks(res?.data))
        }
      },
    }
  )

  useEffect(() => {
    setCount(trucks.length || 0)
  }, [trucks])

  const invalidateTruck = useCallback((value) => setTrucks(value))

  return (
    <List sx={sx.list} id="infiniteScrollArea">
      {trucks.length === 0 && !isFetching && (
        <ListItem sx={sx.loader}>
          <Typography>Data tidak ditemukan</Typography>
        </ListItem>
      )}
      {!isLoading &&
        trucks?.map((item) => <Item key={item.id} item={item} invalidateTruck={invalidateTruck} />)}
      {isLoading && (
        <ListItem sx={sx.loader}>
          <CircularProgress size={24} />
        </ListItem>
      )}
    </List>
  )
}

export default ListTruck
