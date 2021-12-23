import { Grid } from '@mui/material'
import { memo, useMemo } from 'react'
import { usePositionEnums } from '@components/PositionField'
import FilterButton, { useClearHandler, useFilterHandler, Select } from '@components/FilterButton'

function Filter() {
  //
  const filterHandler = useFilterHandler()
  const clearHandler = useClearHandler()
  const emptyValues = useMemo(() => ({ position: '', 'user.roles.name': '' }), [])
  const { enums } = usePositionEnums()

  const roleEnums = useMemo(() => {
    return [
      ['Admin', 'Admin'],
      ['Administrator', 'Administrator'],
      ['Operator', 'Operator'],
    ]
  }, [])

  return (
    <FilterButton emptyValues={emptyValues} onFilter={filterHandler} onClear={clearHandler}>
      <Grid container columnSpacing={2} rowSpacing={2} p={2}>
        <Grid item xs={12}>
          <Select items={enums} name="position" label="Jabatan" />
        </Grid>
        <Grid item xs={12}>
          <Select items={roleEnums} name="user.roles.name" label="Role" />
        </Grid>
      </Grid>
    </FilterButton>
  )
}

export default memo(Filter)
