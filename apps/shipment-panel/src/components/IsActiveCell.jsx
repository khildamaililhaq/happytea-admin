import { Chip } from '@mui/material'

const IsActiveCell = (...args) => {
  const [cellProps] = args
  const original = cellProps?.cell?.row?.original
  return (
    <Chip
      sx={{
        width: '100%',
        maxWidth: '95px',
        backgroundColor: original?.is_active_color,
        color: '#FFFFFF',
        fontSize: 12,
        lineHeight: 14,
        borderRadius: 2,
        p: 0,
      }}
      label={original?.is_active_display}
    />
  )
}

export default IsActiveCell
