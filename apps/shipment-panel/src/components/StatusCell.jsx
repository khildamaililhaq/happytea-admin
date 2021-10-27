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

const StatusCell = (...[cellProps]) => {
  const original = cellProps?.cell?.row?.original
  return (
    <Chip
      sx={{ ...sx, backgroundColor: original?.status_color }}
      label={original?.status_display}
    />
  )
}

export default StatusCell
