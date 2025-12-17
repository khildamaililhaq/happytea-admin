import { Stack, Typography } from '@mui/material'
import { memo } from 'react'
import useNestedColumns from './useNestedColumns'
import NestedTable from './NestedTable'
import config from '../config'

function List({ loading, refetch }) {
  const columns = useNestedColumns()
  return (
    <Stack flex={1}>
      <Stack direction="row" spacing={2} pb={2}>
        <Stack direction="row" spacing={2} flex={1} justifyContent="space-between">
          <Typography variant="h6" fontWeight="bold">
            Data Assignment
          </Typography>
        </Stack>
      </Stack>
      <NestedTable columns={columns} loading={loading} refetch={refetch} />
    </Stack>
  )
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
