//
import { Paper, Stack } from '@mui/material'
import { Fragment, memo } from 'react'
import { useTable, usePagination } from 'react-table'
import { BaseTable } from '@sanlog/components'
import { customer as api } from '@api'
import useTableQuery from '@lib/useTableQuery'
import CreateButton from '@components/CreateButton'
import TableFooter from '@components/TableFooter'
//
import config from './config'
import useColumns from './useColumns'
import useData from './useData'

function List() {
  const result = useTableQuery([config.name, 'list'], api, { includes: ['subdistricts'] })

  const { isLoading, isFetching } = result

  const data = useData(result?.data?.data)

  const meta = result?.data?.meta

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
            <CreateButton label={`Tambah ${config.title}`} />
          </Stack>
        </Stack>
        <Paper variant="outlined" sx={{ borderRadius: 3, p: 0.5 }}>
          <BaseTable {...tableProps} loading={isLoading} selectable={false} sortable={false} />
          <TableFooter
            totalPage={meta?.total_page}
            currentPage={meta?.current_page}
            totalData={meta?.total_data}
            title={config.title}
            loading={isLoading || isFetching}
          />
        </Paper>
      </Stack>
    </Fragment>
  )
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
