import { useCallback, useState } from 'react'
import { CircularProgress, Stack } from '@mui/material'
import { useMutation } from 'react-query'
import { truck as api } from '@api/'
import StyledSwitch from '@components/StyledSwitch'

const sx = {
  stack: {
    mx: '10px',
    my: '10px',
    width: '32px',
    height: '20px',
    backgroundColor: 'rgba(179, 195, 211, 0.5)',
    borderRadius: '10px',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    display: 'inline-flex',
  },
}

const StatusCell = (...args) => {
  const [cellProps] = args
  const { is_active = false, id = null } = cellProps?.cell?.row?.original
  const [value, setValue] = useState(is_active)
  const fn = useCallback(() => api.patch(id, { is_active: !value }), [value, id])
  const onSuccess = useCallback((result) => {
    setValue(result.data.is_active)
  }, [])
  const { isLoading, mutate } = useMutation(fn, {
    onSuccess,
  })

  return isLoading ? (
    <Stack sx={sx.stack}>
      <CircularProgress sx={{ left: 10 }} size={14} />
    </Stack>
  ) : (
    <StyledSwitch checked={value} onChange={mutate} color="rgba(255,255,255)" />
  )
}

export default StatusCell
