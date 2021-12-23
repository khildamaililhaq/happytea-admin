/* eslint-disable no-unused-vars */
import { Stack, Typography } from '@mui/material'
import { Fragment, memo } from 'react'
import { useTable, usePagination, useSortBy } from 'react-table'
import { BaseTable } from '@sanlog/components'
import { employee as api } from '@api'
import useTableQuery from '@lib/useTableQuery'
import CreateButton from '@components/CreateButton'
import TableFooter from '@components/TableFooter'
import usePerPage from '@lib/usePerPage'
import StyledPaper from '@components/StyledPaper'
import { useFilterParams } from '@components/FilterButton'
import useSortQuery from '@lib/useSortQuery'
import config from './config'
import useColumns from './useColumns'
import useData from './useData'
import Search from './Search'

import Filter from './Filter'

function List() {
  const filters = useFilterParams()
  const result = useTableQuery([config.name, 'list'], api, {
    filters: [{ key: 'position', value: 'driver', where: 'not_in' }, ...filters],
    includes: ['user'],
  })

  const { isLoading, isFetching } = result

  const data = useData(result?.data?.data)

  const meta = result?.data?.meta

  const columns = useColumns()

  const tableProps = useTable(
    {
      columns,
      data,
      initialState: {
        pageSize: usePerPage(),
      },
      manualPagination: true,
      pageCount: parseFloat(meta?.total_page ?? 1),
      disableMultiSort: true,
      manualSortBy: true,
    },
    useSortBy,
    usePagination
  )

  useSortQuery(tableProps?.state?.sortBy)

  return (
    <Fragment>
      <Stack
        sx={{
          p: 2,
          flex: 1,
        }}
      >
        <Stack direction="row" spacing={2} pb={2}>
          <Stack direction="row" spacing={2} sx={{ flex: 1, justifyContent: 'space-between' }}>
            <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>
              Daftar {config.title}
            </Typography>
            <CreateButton label={`Tambah ${config.title}`} />
          </Stack>
        </Stack>
        <StyledPaper>
          <BaseTable
            {...tableProps}
            SearchComponent={Search}
            loading={isLoading}
            selectable={false}
            sortable
            FilterComponent={Filter}
          />
          <TableFooter
            totalPage={meta?.total_page}
            currentPage={meta?.current_page}
            totalData={meta?.total_data}
            title={config.title}
            loading={isLoading || isFetching}
          />
        </StyledPaper>
      </Stack>
    </Fragment>
  )
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
