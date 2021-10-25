import { Paper, Stack } from '@mui/material'
import { Fragment, memo } from 'react'
import { useTable, usePagination } from 'react-table'
import { BaseTable } from '@sanlog/components'
import { customer as api } from '@api'
import useTableQuery from '@lib/useTableQuery'
import TableFooter from '@components/TableFooter'
import CreateButton from '@components/CreateButton'

import useColumns from './useColumns'
import useData from './useData'

function List() {
  //
  const result = useTableQuery('customer_index', api)

  const data = useData(result?.data?.data)

  const columns = useColumns()

  const tableProps = useTable(
    {
      columns,
      data,
      initialState: {
        pageSize: 10,
      },
    },
    usePagination
  )

  return (
    <Fragment>
      <Stack
        sx={{
          p: 2,
          flex: 1,
        }}
      >
        <Stack direction="row" spacing={2} pb={2}>
          <Stack direction="row" spacing={2} sx={{ flex: 1, justifyContent: 'flex-end' }}>
            <CreateButton label="Tambah Customer" />
          </Stack>
        </Stack>
        <Paper variant="outlined" square>
          <BaseTable {...tableProps} loading={result?.isLoading || result?.isFetching} />
          <TableFooter
            totalPage={result?.data?.total_page}
            currentPage={result?.data?.current_page}
            totalData={result?.data?.total_data}
            title="Customer"
            loading={result?.isLoading || result?.isFetching}
          />
        </Paper>
      </Stack>
    </Fragment>
  )
}

export default memo(List)
