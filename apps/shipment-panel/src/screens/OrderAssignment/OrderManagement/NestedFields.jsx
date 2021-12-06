import { Stack, Typography } from '@mui/material'
import { memo, useMemo, useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import AddButton from './AddButton'
import useNestedColumns from './useNestedColumns'
import NestedTable from './NestedTable'
import config from './config'
import { Provider } from './context'

function List() {
  const { control } = useFormContext()
  const [rowEditing, setRowEditing] = useState(false)
  const [isAdd, setAdd] = useState(false)
  const { fields, append, remove } = useFieldArray({
    control,
    name: config.nestedFieldName,
    keyName: 'key',
  })

  const columns = useNestedColumns()
  const emptyRow = useMemo(
    () => ({
      id: '',
      plant: '',
      destination: '',
      estimation_qty: '',
      note: '',
      _destroy: false,
    }),
    []
  )
  const data = useMemo(() => fields, [fields])

  const value = useMemo(
    () => ({
      rowEditing,
      setRowEditing,
      isAdd,
      setAdd,
    }),
    [isAdd, rowEditing]
  )

  return (
    <Provider value={value}>
      <Stack flex={1}>
        <Stack direction="row" spacing={2} pb={2}>
          <Stack direction="row" spacing={2} flex={1} justifyContent="space-between">
            <Typography variant="h6" fontWeight="bold">
              Daftar Plant / Penjemputan
            </Typography>
            <AddButton
              label="Tambah Plant"
              disabled={rowEditing || isAdd}
              onClick={() => {
                setAdd(true)
                append(emptyRow)
              }}
            />
          </Stack>
        </Stack>
        <NestedTable
          columns={columns}
          fields={data}
          handleRemove={remove}
          nestedFieldName={config.nestedFieldName}
        />
      </Stack>
    </Provider>
  )
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
