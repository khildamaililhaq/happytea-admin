import { Button, Stack, Typography } from '@mui/material'
import { Fragment, memo, useMemo } from 'react'
import { useTable, usePagination, useExpanded, useSortBy } from 'react-table'
import { BaseTable } from '@sanlog/components'
import { batch as api } from '@api'
import { Link, useRouteMatch } from 'react-router-dom'
import useTableQuery from '@lib/useTableQuery'
import CreateButton from '@components/CreateButton'
import TableFooter from '@components/TableFooter'
import StyledPaper from '@components/StyledPaper'
import useSortQuery from '@lib/useSortQuery'
import usePerPage from '@lib/usePerPage'
import { QrCode } from '@mui/icons-material'
import config from './config'
import useData from './useData'
import useColumns from './useColumns'
import Search from './Search'
import PlantTable from './PlantTable'
import ProductionInfo from './ProductionInfo'

function useRenderRowSubComponent(Component) {
  return useMemo(
    () =>
      ({ row, tableProps }) =>
        <Component rowData={row} {...tableProps} />,
    []
  )
}

function List() {
  const result = useTableQuery([config.name, 'list'], api)

  const renderRowSubComponent = useRenderRowSubComponent(PlantTable)
  const { path } = useRouteMatch()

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
        <ProductionInfo />
        <Stack direction="row" spacing={2} pb={2} marginTop={2}>
          <Stack direction="row" spacing={2} sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 'bold', fontSize: '24px', flex: 1 }}>
              Daftar {config.title}
            </Typography>
            <Button
              variant="outlined"
              color="primary"
              component={Link}
              to={`${path}/driver/generate-qr-code`}
              startIcon={<QrCode />}
            >
              Generate QR Code
            </Button>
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
