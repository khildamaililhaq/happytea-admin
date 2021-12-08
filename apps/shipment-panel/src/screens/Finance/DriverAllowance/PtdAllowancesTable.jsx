import { Stack, Typography } from '@mui/material'
import { memo, useMemo, useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import AddButton from './AddButton'
import usePtdAllowancesColumns from './usePtdAllowanceColumns'
import NestedTable from './NestedTable'
import config from './config'
import DriverAllowanceContext from './context'

function PtdAllowanceTable() {
  const { control } = useFormContext()
  const [rowEditing, setRowEditing] = useState(false)
  const [isAdd, setAdd] = useState(false)
  const { fields, append, remove } = useFieldArray({
    control,
    name: config.ptdNestedField,
    keyName: 'key',
  })

  const columns = usePtdAllowancesColumns()
  const emptyRow = useMemo(
    () => ({
      id: '',
      plant: '',
      destination: '',
      allowance: '',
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
    <DriverAllowanceContext.Provider value={defaultValue}>
      <Stack flex={1}>
        <Stack direction="row" spacing={2} pb={2}>
          <Stack direction="row" spacing={2} sx={{ flex: 1, justifyContent: 'space-between' }}>
            <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>Daftar Pengiriman</Typography>
            <AddButton
              label="Tambah Rute Tujuan"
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
          nestedFieldName={config.ptdNestedField}
        />
      </Stack>
    </DriverAllowanceContext.Provider>
  )
}

const MemoizedPtdAllowanceTable = memo(PtdAllowanceTable)

MemoizedPtdAllowanceTable.displayName = `${config.ptdNestedField}_PtdAllowanceTable`

export default MemoizedPtdAllowanceTable
