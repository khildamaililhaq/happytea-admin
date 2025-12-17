/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { Stack, Typography, CircularProgress } from '@mui/material'
import { memo, useEffect, useMemo, useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { useQuery } from 'react-query'
import { plant as plantApi } from '@api'
import { Box } from '@mui/system'
import AddButton from './AddButton'
import useNestedColumns from './useNestedColumns'
import NestedTable from './NestedTable'
import config from './config'
import { Provider } from './context'

function List() {
  const { control, setValue } = useFormContext()
  const [rowEditing, setRowEditing] = useState(true)
  const [isAdd, setAdd] = useState(true)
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

  const plants = useQuery(
    ['plants'],
    () => plantApi.index({ params: { 'order[0][key]': 'alias', 'order[0][value]': 'asc' } }),
    {
      enabled: false,
      onSuccess: (res) => {
        // eslint-disable-next-line no-shadow
        const { data } = res

        data?.data?.map((item, index) =>
          setValue(`${config.nestedFieldName}[${index}].plant`, {
            id: item?.id,
            name: `${item?.alias} - ${item?.name}`,
          })
        )
      },
    }
  )

  useEffect(() => {
    plants.refetch()
  }, [])

  return (
    <Provider value={value}>
      <Stack flex={1}>
        <Stack direction="row" spacing={2} pb={2}>
          <Stack direction="row" spacing={2} flex={1} justifyContent="space-between">
            <Typography variant="h6" fontWeight="bold">
              Daftar Plant / Penjemputan
            </Typography>
            {/* <AddButton
              label="Tambah Plant"
              disabled={rowEditing || isAdd}
              onClick={() => {
                setAdd(true)
                append(emptyRow)
              }}
            /> */}
          </Stack>
        </Stack>
        {plants.isFetching ? (
          <Box display="flex" justifyContent="center">
            <CircularProgress size={24} />
          </Box>
        ) : (
          <NestedTable
            columns={columns}
            fields={data}
            handleRemove={remove}
            nestedFieldName={config.nestedFieldName}
          />
        )}
      </Stack>
    </Provider>
  )
}

const MemoizedList = memo(List)

MemoizedList.displayName = `${config.name}_LIST`

export default MemoizedList
