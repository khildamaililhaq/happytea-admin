import { memo } from 'react'
import { IconButton } from '@mui/material'
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
} from '@mui/icons-material'

function TogglePassword(props) {
  const {
    onToggle: handleToggle = () => null,
    type = 'password',
    sx = {},
    disabled = false,
  } = props

  function handleClick() {
    handleToggle()
  }

  return (
    <IconButton size="small" onClick={handleClick} sx={sx} color="primary" disabled={disabled}>
      {type === 'password' ? (
        <VisibilityIcon color={disabled ? 'disabled' : 'primary'} />
      ) : (
        <VisibilityOffIcon color={disabled ? 'disabled' : 'primary'} />
      )}
    </IconButton>
  )
}

export default memo(TogglePassword)
