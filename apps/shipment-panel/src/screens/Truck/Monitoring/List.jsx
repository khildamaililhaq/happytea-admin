import StyledPaper from '@components/StyledPaper'
import { Tab, Tabs, TextField, Typography } from '@mui/material'
import React, { memo, useState } from 'react'
import ListAllTruck from './ListAllTruck'
import ListOfflineTruck from './ListOfflineTruck'
import ListOnlineTruck from './ListOnlineTruck'

const style = {
  container: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
  },
  title: { fontWeight: 'bold', marginBottom: '24px' },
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
  const [value, setValue] = useState(0)
  const [search, setSearch] = useState()
  const [count, setCount] = useState(0)
  const handleTabChange = (e, newValue) => {
    setSearch()
    setValue(newValue)
  }

  return (
    <StyledPaper sx={style.container}>
      <Typography variant="h6" sx={style.title}>
        {
          {
            0: 'Semua ',
            1: 'Online ',
            2: 'Offline ',
          }[value]
        }
        GPS ({count})
      </Typography>
      <TextField
        variant="outlined"
        placeholder="Cari nopol truk"
        sx={style.searchInput}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Tabs sx={style.tabs} value={value} onChange={handleTabChange}>
        <Tab label="Semua" sx={style.tab} />
        <Tab label="Online" sx={style.tab} />
        <Tab label="Offline" sx={style.tab} />
      </Tabs>
      <ListAllTruck value={value} index={0} search={search} setCount={(val) => setCount(val)} />
      <ListOnlineTruck value={value} index={1} search={search} setCount={(val) => setCount(val)} />
      <ListOfflineTruck value={value} index={2} search={search} setCount={(val) => setCount(val)} />
    </StyledPaper>
  )
}

export default memo(List)
