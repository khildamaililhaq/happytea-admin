/* eslint-disable no-unused-vars */
/* eslint-disable no-console */
import {
  Box,
  Paper,
  Stack,
  Button,
  Chip,
  IconButton,
  Avatar,
  Tooltip,
  Typography,
} from '@mui/material'
import { Fragment, useMemo, memo } from 'react'
import { useTable, usePagination } from 'react-table'
import {
  BaseTable,
  SvgImage,
  IconButtonLink,
  TablePagination,
} from '@sanlog/components'
import Axios from 'axios'
import { ReactComponent as AddIcon } from '@assets/add_icon.svg'
import { ReactComponent as ExportIcon } from '@assets/export_icon.svg'
import { ReactComponent as EditIcon } from '@assets/edit_icon.svg'
import { ReactComponent as TrashIcon } from '@assets/trash_icon.svg'
import { useQuery } from 'react-query'
import env from '@config/env'
import useQueryString from '@lib/hooks/useQueryString'
import { useRouteMatch } from 'react-router-dom'

function List() {
  // const queryClient = useQueryClient()
  const { params } = useQueryString()
  const { path } = useRouteMatch()
  // const result = {}
  const result = useQuery(
    ['drivers', params],
    async () => {
      console.log({ params })
      const response = await Axios.get(
        `${env.API_HOST}${env.API_NAMESPACE}/drivers`,
        {
          params: { page: params?.page ?? 1 },
        }
      )
      return response?.data
    },
    { keepPreviousData: true }
  )

  const columns = useMemo(
    () => [
      {
        Header: 'Nama',
        accessor: 'name',
        Cell: (...[cellProps]) => {
          const { value } = cellProps
          return (
            <Stack direction="row" sx={{ alignItems: 'center' }} spacing={1}>
              <Avatar sx={{ width: 30, height: 30, fontSize: 12 }}>
                {`${value}`
                  .split(' ')
                  .map((v) => v[0])
                  .join('')}
              </Avatar>
              <span>{value}</span>
            </Stack>
          )
        },
      },
      {
        Header: 'NIK',
        accessor: 'nik',
      },
      { Header: 'HP', accessor: 'phone' },
      { Header: 'Alamat', accessor: 'address' },
      { Header: 'Bank', accessor: 'bank' },
      { Header: 'Rekening', accessor: 'bank_account' },
      {
        Header: 'Status',
        accessor: 'status',
        Cell: (...[cellProps]) => {
          const { value } = cellProps
          return (
            <Chip
              sx={{
                width: '100%',
                maxWidth: '95px',
                backgroundColor: (theme) =>
                  value ? '#50B313' : theme.palette.primary.main,
                color: '#FFFFFF',
                fontSize: 12,
                lineHeight: 14,
                borderRadius: 2,
                p: 0,
              }}
              label={value ? 'Ready' : 'Not Ready'}
            />
          )
        },
      },
      {
        id: '_',
        Header: '',
        Cell: (...[cellProps]) => {
          const rowValues = cellProps?.cell?.row?.original
          return (
            <Stack direction="row" spacing={0.5} justifyContent="flex-end">
              <Tooltip title="Edit">
                <IconButtonLink size="small" to={`${path}/${rowValues.id}`}>
                  <SvgImage
                    icon={EditIcon}
                    sx={{
                      color: (theme) => theme.palette.grey[800],
                      width: 18,
                      height: 18,
                    }}
                  />
                </IconButtonLink>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton size="small" onClick={() => console.log(rowValues)}>
                  <SvgImage
                    icon={TrashIcon}
                    sx={{
                      color: (theme) => theme.palette.grey[800],
                      width: 18,
                      height: 18,
                    }}
                  />
                </IconButton>
              </Tooltip>
            </Stack>
          )
        },
      },
    ],
    [path]
  )

  const {
    getTableProps,
    page,
    prepareRow,
    headerGroups,
    visibleColumns,
    getTableBodyProps = () => null,
  } = useTable(
    {
      columns,
      data: result?.data?.data ?? [],
      initialState: {
        pageSize: 20,
      },
    },
    usePagination
  )

  const props = {
    getTableProps,
    page,
    prepareRow,
    headerGroups,
    visibleColumns,
    loading: result?.isLoading || result?.isFetching,
    getTableBodyProps,
  }

  return (
    <Fragment>
      <Stack sx={{ p: 2, flex: 1 }}>
        <Stack direction="row" spacing={2} pb={2}>
          <Stack
            direction="row"
            spacing={2}
            sx={{ flex: 1, justifyContent: 'flex-end' }}
          >
            <Button
              disableElevation
              color="primary"
              variant="contained"
              startIcon={
                <SvgImage
                  icon={AddIcon}
                  sx={{ color: 'white', width: 24, height: 24 }}
                />
              }
            >
              Tambah Pengemudi
            </Button>
            <Button
              disableElevation
              color="primary"
              variant="contained"
              startIcon={
                <SvgImage
                  icon={ExportIcon}
                  sx={{ color: 'white', width: 24, height: 24 }}
                />
              }
            >
              Export Data
            </Button>
          </Stack>
        </Stack>
        <Paper variant="outlined" square>
          <BaseTable {...props} />
          <Stack direction="row">
            <Box sx={{ p: 2 }}>
              <Typography component="span">Halaman</Typography>
              <Typography component="span">
                {` ${result?.data?.current_page ?? 1} `}
              </Typography>
              <Typography component="span"> Dari </Typography>
              <Typography component="span">
                {result?.data?.total_page ?? 1}
              </Typography>
            </Box>
            <Stack
              sx={{ p: 2, flex: 1 }}
              alignItems="center"
              justifyContent="center"
            >
              <TablePagination
                totalPage={result?.data?.total_page ?? 1}
                currentPage={result?.data?.current_page ?? 1}
              />
            </Stack>
            <Box sx={{ p: 2 }}>
              <Typography component="span">Total</Typography>
              <Typography component="span">{` ${
                result?.data?.total_data ?? 0
              } `}</Typography>
              <Typography component="span">Pengemudi</Typography>
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Fragment>
  )
}

export default memo(List)
