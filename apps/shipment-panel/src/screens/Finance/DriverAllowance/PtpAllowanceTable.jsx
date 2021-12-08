import { Stack, Typography } from '@mui/material'
import { memo, useMemo, useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import AddButton from './AddButton'
import usePtpAllowanceColumns from './usePtpAllowanceColumns'
import NestedTable from './NestedTable'
import config from './config'
import DriverAllowanceContext from './context'

function PtpAllowanceTable() {
  const { control } = useFormContext()
  const [rowEditing, setRowEditing] = useState(false)
  const [isAdd, setAdd] = useState(false)
  const { fields, append, remove } = useFieldArray({
    control,
    name: config.ptpNestedField,
    keyName: 'key',
  })

  const columns = usePtpAllowanceColumns()
  const emptyRow = useMemo(
    () => ({
      id: '',
      plant_origin: '',
      plant_destination: '',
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
            <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>
              Daftar Rute Pabrik ke Pabrik
            </Typography>
            <AddButton
              label="Tambah Rute Pabrik ke Pabrik"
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
          nestedFieldName={config.ptpNestedField}
        />
      </Stack>
    </DriverAllowanceContext.Provider>
  )
}

const MemoizedPtpAllowanceTable = memo(PtpAllowanceTable)

MemoizedPtpAllowanceTable.displayName = `${config.ptpNestedField}_PtpAllowanceTable`

export default MemoizedPtpAllowanceTable
