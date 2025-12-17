import { Stack, Typography } from '@mui/material'
import { memo, useMemo, useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import AddButton from './AddButton'
import useLadingRoutesCostsColumns from './useLadingRoutesCostsColumns'
import NestedTable from './NestedTable'
import config from './config'
import LadingCostContext from './context'

function List() {
  const { control } = useFormContext()
  const [rowEditing, setRowEditing] = useState(false)
  const [isAdd, setAdd] = useState(false)
  const { fields, append, remove } = useFieldArray({
    control,
    name: config.ladingCostNestedField,
    keyName: 'key',
  })

  const columns = useLadingRoutesCostsColumns()
  const emptyRow = useMemo(
    () => ({
      id: '',
      plant: '',
      destination: '',
      cost: '',
      _destroy: false,
    }),
    []
  )
  const data = useMemo(() => fields, [fields])

  const defaultValue = useMemo(
    () => ({
      rowEditing,
      setRowEditing,
      isAdd,
      setAdd,
    }),
    [isAdd, rowEditing]
  )

  return (
    <LadingCostContext.Provider value={defaultValue}>
      <Stack flex={1}>
        <Stack direction="row" spacing={2} pb={2}>
          <Stack direction="row" spacing={2} flex={1} justifyContent="space-between">
            <Typography variant="h6" fontWeight="bold">
              Data Material Yang Dibeli
            </Typography>
            <AddButton
              label="Tambah Material"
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
          nestedFieldName={config.ladingCostNestedField}
        />
      </Stack>
    </LadingCostContext.Provider>
  )
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
