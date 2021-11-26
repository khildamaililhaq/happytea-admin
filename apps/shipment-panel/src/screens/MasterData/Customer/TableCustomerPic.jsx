import { Stack } from '@mui/material'
import { Fragment, memo } from 'react'
import { useTable, usePagination } from 'react-table'
import { BaseTable } from '@sanlog/components'
import { useParams } from 'react-router-dom'
import AddButton from './AddButton'
import useEditableTable from './useEditableTable'

const config = {
  name: 'PIC',
}

function List() {
  const params = useParams()
  const { data, columns, addNewRow } = useEditableTable()

  const tableProps = useTable(
    {
      columns,
      data,
      initialState: {
        pageSize: 100,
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
            <AddButton label="Tambah PIC" onClick={addNewRow} />
          </Stack>
        </Stack>
        <BaseTable {...tableProps} selectable={false} sortable={false} />
      </Stack>
    </Fragment>
  ) : null
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
