import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'

function SwitchCell(...[cellProps]) {
  const original = cellProps?.cell?.row?.original

  return (
    <FormControlLabel
      control={<Switch defaultChecked={original?.is_active} />}
      label={original?.is_active_display}
    />
  )
}

export default SwitchCell
