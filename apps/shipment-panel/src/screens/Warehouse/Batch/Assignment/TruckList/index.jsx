import StyledPaper from '@components/StyledPaper'
import { Tab, Tabs, TextField, Typography } from '@mui/material'
import React, { memo, useCallback, useState } from 'react'
import { useParams } from 'react-router-dom'
import ListTruck from './ListTruck'

const style = {
  container: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: '24px',
  },
  searchInput: {
    borderRadius: '16px',
  },
  tabs: {
    marginTop: '16px',
    width: '100%',
  },
  tab: {
    flex: 1,
  },
}

const List = () => {
  const [tabValue, setTabValue] = useState(0)
  const [count, setCount] = useState(0)
  const { id } = useParams()
  const [params, setParams] = useState({ key: 'list-queue-truck' })
  const handleTabChange = (e, newValue) => {
    switch (newValue) {
      case 0:
        setParams({ key: 'list-all-truck' })
        break
      case 1:
        setParams({
          key: 'list-online-truck',
          type: 'NON'
        })
        break
      case 2:
        setParams({
          key: 'list-offline-truck',
          type: 'NON'
        })
        break
      default:
        break
    }

    setTabValue(newValue)
  }

  const handleSearch = (e) => {
    const { value } = e.target
    setParams({ ...params, 'q[vin_cont]': value })
  }

  const setCountData = useCallback((val) => setCount(val), [])

  return (
    <StyledPaper sx={style.container}>
      <Typography variant="h6" sx={style.title}>
        {
          {
            0: 'Alokasi ',
            1: 'Non Alokasi ',
          }[tabValue]
        }
        GPS ({count})
      </Typography>
      <TextField
        variant="outlined"
        placeholder="Cari nopol truk"
        sx={style.searchInput}
        onChange={handleSearch}
      />
      <Tabs sx={style.tabs} value={tabValue} onChange={handleTabChange}>
        <Tab label="Alokasi" sx={style.tab} />
        <Tab label="Non Alokasi" sx={style.tab} />
      </Tabs>
      <ListTruck id={id} params={params} setCount={setCountData} key={params.key} />
    </StyledPaper>
  )
}

export default memo(List)
