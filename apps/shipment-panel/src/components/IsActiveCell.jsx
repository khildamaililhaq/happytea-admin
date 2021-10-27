import { Chip } from '@mui/material'

const sx = {
  width: '100%',
  maxWidth: '95px',
  color: '#FFFFFF',
  fontSize: 12,
  lineHeight: 14,
  borderRadius: 2,
  p: 0,
}

const IsActiveCell = (...args) => {
  const [cellProps] = args
  const original = cellProps?.cell?.row?.original

  return (
    <Chip
      sx={{ ...sx, backgroundColor: original?.is_active_color }}
      label={original?.is_active_display}
    />
  )
}

export default IsActiveCell
