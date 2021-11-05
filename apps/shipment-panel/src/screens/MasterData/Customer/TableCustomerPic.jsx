/* eslint-disable no-unused-vars */
//
import { Paper, Stack } from '@mui/material'
import { Fragment, memo, useMemo } from 'react'
import { useTable, usePagination } from 'react-table'
import { BaseTable } from '@sanlog/components'
import TableFooter from '@components/TableFooter'
import { useWatch, useFormContext } from 'react-hook-form'
import { useParams } from 'react-router-dom'
//
import ActionCell from './ActionCell'
import ModalPic from './ModalPic'

const config = {
  name: 'PIC',
}

function List(props) {
  const { onSave: saveToParent } = props
  const params = useParams()
  const { control, setValue, handleSubmit, getValues } = useFormContext()
  const usersData = useWatch({ name: 'users', control, defaultValue: [] })

  const data = useMemo(() => {
    return (usersData ?? [])?.map?.((datum) => ({
      ...datum,
      //
      // handleDestroy: handleDestroy(datum?.id),
    }))
  }, [usersData])

  const columns = useMemo(() => {
    return [
      { Header: 'Nama', accessor: 'name' },
      { Header: 'Email', accessor: 'email' },
      { Header: 'HP', accessor: 'phone_number' },
      // { id: '_', Header: '', Cell: ActionCell },
    ]
  }, [])

  const handleSavePic = useMemo(
    () => (e) => {
      //
      // saveToParent(e)
      // setValue('users', [...getValues('users'), e])
      setValue('users', [...getValues()?.users, e])
    },
    [getValues, setValue]
  )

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

  return params?.id ? (
    <Fragment>
      <Stack
        sx={{
          p: 2,
          flex: 1,
        }}
      >
        <Stack direction="row" spacing={2} pb={2}>
          <Stack direction="row" spacing={2} sx={{ flex: 1, justifyContent: 'flex-end' }}>
            <ModalPic onSave={handleSavePic} />
          </Stack>
        </Stack>
        <Paper variant="outlined" sx={{ borderRadius: 3, p: 0.5 }}>
          <BaseTable {...tableProps} selectable={false} sortable={false} />
          <TableFooter totalPage={1} currentPage={1} totalData={data?.length} title="PIC" />
        </Paper>
      </Stack>
    </Fragment>
  ) : null
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
