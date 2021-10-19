import { memo } from 'react'
import { IconButton } from '@mui/material'
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
} from '@mui/icons-material'

function TogglePassword(props) {
  const { onToggle: handleToggle = () => null, type = 'password', sx = {} } = props

  function handleClick() {
    handleToggle()
  }

  return (
    <IconButton size="small" onClick={handleClick} sx={sx} color="primary">
      {type === 'password' ? <VisibilityIcon /> : <VisibilityOffIcon />}
    </IconButton>
  )
}

export default memo(TogglePassword)
