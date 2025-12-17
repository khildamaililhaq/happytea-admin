import { memo, useState } from 'react'
import { useQuery } from 'react-query'
import { orderManagement as api, role } from '@api'
import StyledPaper from '@components/StyledPaper'
import { Grid } from '@mui/material'
import config from './config'
import ProductionCard from './ProductionCard'

function ProductionInfo() {
  const [data, setData] = useState([])

  useQuery([config.name, 'info'], api.today, {
    onSuccess: (values) => {
      setData(values?.data)
    },
  })

  return (
    <StyledPaper>
      <Grid container spacing={13}>
        {data &&
          data.map((_data) => (
            <Grid item xs={3}>
              <ProductionCard data={_data} />
            </Grid>
          ))}
      </Grid>
    </StyledPaper>
  )
}

const MemoizedEdit = memo(ProductionInfo)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
