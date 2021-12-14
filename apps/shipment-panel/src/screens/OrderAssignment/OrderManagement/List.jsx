import { Stack, Typography } from '@mui/material'
import { Fragment, memo, useMemo } from 'react'
import { useTable, usePagination, useExpanded, useSortBy } from 'react-table'
import { BaseTable } from '@sanlog/components'
import { orderManagement as api } from '@api'
import useTableQuery from '@lib/useTableQuery'
import CreateButton from '@components/CreateButton'
import TableFooter from '@components/TableFooter'
import StyledPaper from '@components/StyledPaper'
import useSortQuery from '@lib/useSortQuery'
//
import config from './config'
import useData from './useData'
import useColumns from './useColumns'
import Search from './Search'
import PlantTable from './PlantTable'

function useRenderRowSubComponent(Component) {
  return useMemo(
    () =>
      ({ row, tableProps }) =>
        <Component rowData={row} {...tableProps} />,
    []
  )
}

function List() {
  const result = useTableQuery([config.name, 'list'], api, {
    includes: 'customer, destination, details.plant',
  })

  const renderRowSubComponent = useRenderRowSubComponent(PlantTable)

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
      expandSubRows: false,
      disableMultiSort: true,
      manualSortBy: true,
    },
    useSortBy,
    useExpanded,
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
            renderRowSubComponent={renderRowSubComponent}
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
