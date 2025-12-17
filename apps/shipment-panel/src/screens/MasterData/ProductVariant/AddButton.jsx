import { memo } from 'react'
import { Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

function AddButton(props) {
  const { label = 'Tambah', onClick: handleClick = () => null, disabled } = props

  return (
    <Button
      disableElevation
      color="success"
      variant="contained"
      startIcon={<AddIcon sx={{ color: 'white', width: 24, height: 24 }} />}
      onClick={handleClick}
      disabled={disabled}
      sx={{
        borderRadius: (theme) => theme.spacing(1),
        border: '1px solid rgba(33, 150, 246, 0.175)',
        fontWeight: 'bold',
      }}
    >
      {label}
    </Button>
  )
}

export default memo(AddButton)
