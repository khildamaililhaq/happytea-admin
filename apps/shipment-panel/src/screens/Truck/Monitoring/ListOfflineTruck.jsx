import { truck } from '@api'
import { List } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import Item from './Item'

const ListOfflineTruck = ({ value, index, search, setCount }) => {
  const [data, setData] = useState([])
  const [params, setParams] = useState({
    'filters[0][key]': 'is_active',
    'filters[0][value]': false,
  })

  const { isLoading } = useQuery(['list-truck-offline', search], () => truck.index({ params }), {
    onSuccess: (res) => {
      setCount(res.data?.data?.length)
      setData(res?.data?.data)
    },
    refetchOnWindowFocus: true,
  })

  useEffect(() => {
    if (search) {
      setParams({
        'searches[0][key]': 'vin',
        'searches[0][value]': search,
        'filters[0][key]': 'is_active',
        'filters[0][value]': false,
      })
    }
  }, [search])

  return (
    <div hidden={value !== index}>
      <List
        sx={{
          overflowY: 'auto',
          height: 500,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {isLoading && 'Sedang memuat data...'}
        {data.length === 0 && !isLoading && 'Data tidak ditemukan'}
        {!isLoading &&
          data.map((item) => <Item key={item.id} primary={item.vin} secondary={item.gps_speed} />)}
      </List>
    </div>
  )
}

export default ListOfflineTruck
