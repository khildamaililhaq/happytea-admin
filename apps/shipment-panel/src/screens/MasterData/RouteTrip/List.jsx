import { Stack, Button } from '@mui/material'
import { Fragment, memo } from 'react'
import { useTable, usePagination } from 'react-table'
import { BaseTable, SvgImage, ButtonLink } from '@sanlog/components'
import { ReactComponent as AddIcon } from '@assets/add_icon.svg'
import { ReactComponent as ExportIcon } from '@assets/export_icon.svg'
import { useRouteMatch } from 'react-router-dom'
import { route_trip as api } from '@api'
import useTableQuery from '@lib/useTableQuery'
import TableFooter from '@components/TableFooter'

import StyledPaper from '@components/StyledPaper'
import useColumns from './useColumns'
import useData from './useData'

function List() {
  const { path } = useRouteMatch()

  const result = useTableQuery('route_trip_index', api)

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
            <ButtonLink
              disableElevation
              color="primary"
              variant="contained"
              startIcon={<SvgImage icon={AddIcon} sx={{ color: 'white', width: 24, height: 24 }} />}
              to={`${path}/create`}
            >
              Tambah Rute / Perjalanan
            </ButtonLink>
            <Button
              disableElevation
              color="primary"
              variant="contained"
              startIcon={
                <SvgImage icon={ExportIcon} sx={{ color: 'white', width: 24, height: 24 }} />
              }
            >
              Export Data
            </Button>
          </Stack>
        </Stack>
        <StyledPaper>
          <BaseTable {...tableProps} loading={result?.isLoading || result?.isFetching} />
          <TableFooter
            totalPage={result?.data?.total_page}
            currentPage={result?.data?.current_page}
            totalData={result?.data?.total_data}
            title="Rute / Perjalanan"
            loading={result?.isLoading || result?.isFetching}
          />
        </StyledPaper>
      </Stack>
    </Fragment>
  )
}

export default memo(List)
