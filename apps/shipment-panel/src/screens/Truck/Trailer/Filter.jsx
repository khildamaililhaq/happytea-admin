/* eslint-disable no-console */
/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
import FilterButton, {
  TextField,
  useClearHandler,
  useFilterHandler,
  useFilterQuery,
} from '@components/FilterButton'
import { Grid } from '@mui/material'
import { memo, useMemo } from 'react'

function Filter() {
  //
  const filterHandler = useFilterHandler()
  const clearHandler = useClearHandler()
  const emptyValues = useMemo(() => ({ category: '', destination_id: '', is_active: '' }), [])

  return (
    <FilterButton emptyValues={emptyValues} onFilter={filterHandler} onClear={clearHandler}>
      <Grid container columnSpacing={2} rowSpacing={2} p={2}>
        <Grid item xs={6}>
          <TextField name="destination_id" label="Tujuan" />
        </Grid>
        <Grid item xs={6}>
          <TextField name="category" label="Kategori" />
        </Grid>
        <Grid item xs={12}>
          <TextField name="is_active" label="Status GPS" />
        </Grid>
      </Grid>
    </FilterButton>
  )
}

export default memo(Filter)
