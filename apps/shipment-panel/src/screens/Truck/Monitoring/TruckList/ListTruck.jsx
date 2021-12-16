/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable array-callback-return */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
import { truck } from '@api'
import useFetchInfiniteScroll from '@lib/useFetchInfiniteScroll'
import { CircularProgress, List, ListItem, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Item from './Item'

const sx = {
  list: {
    overflowY: 'auto',
    height: 500,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  loader: { display: 'flex', justifyContent: 'center' },
}

const ListTruck = ({ key, params, setCount }) => {
  const { loader, data, isLoading, hasNextPage } = useFetchInfiniteScroll(truck.index, key, params)

  useEffect(() => {
    setCount(data?.pages[0]?.data?.meta?.total_data || 0)
  }, [data?.pages])

  return (
    <List sx={sx.list} id="infiniteScrollArea">
      {data?.pages[0]?.data?.data.length === 0 && (
        <ListItem ref={loader} sx={sx.loader}>
          <Typography>Data tidak ditemukan</Typography>
        </ListItem>
      )}
      {!isLoading &&
        data?.pages &&
        data?.pages.map((pages) => {
          const render = []
          pages?.data?.data.map((item) =>
            render.push(<Item key={item.id} primary={item.vin} secondary={item.gps_speed} />)
          )

          return render
        })}

      {hasNextPage !== false && (
        <ListItem ref={loader} sx={sx.loader}>
          <CircularProgress size={24} />
        </ListItem>
      )}
    </List>
  )
}

export default ListTruck
