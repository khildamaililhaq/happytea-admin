import { Chip } from '@mui/material'

const StatusCell = (...[cellProps]) => {
  const original = cellProps?.cell?.row?.original
  return (
    <Chip
      sx={{
        width: '100%',
        maxWidth: '95px',
        backgroundColor: original?.status_color,
        color: '#FFFFFF',
        fontSize: 12,
        lineHeight: 14,
        borderRadius: 2,
        p: 0,
      }}
      label={original?.status_display}
    />
  )
}

export default StatusCell
