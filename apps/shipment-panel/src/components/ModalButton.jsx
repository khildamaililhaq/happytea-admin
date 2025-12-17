import { memo } from 'react'
import { SvgImage } from '@sanlog/components'
import { Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

function ModalButton(props) {
  const { label, onClick: handleClick = () => null } = props

  return (
    <Button
      disableElevation
      color="secondary"
      variant="contained"
      startIcon={
        <SvgImage icon={AddIcon} sx={{ color: 'rgba(33, 150, 246, 1)', width: 24, height: 24 }} />
      }
      onClick={handleClick}
      sx={{
        borderRadius: (theme) => theme.spacing(1),
        color: 'rgba(33, 150, 246, 1)',
        backgroundColor: 'rgba(238, 247, 254, 1)',
        border: '1px solid rgba(33, 150, 246, 0.175)',
        fontWeight: 'bold',
        '&:hover': {
          backgroundColor: 'rgba(238, 247, 254, 1)',
        },
        '&:focus': {
          backgroundColor: 'rgba(238, 247, 254, 1)',
        },
        '&:active': {
          backgroundColor: 'rgba(238, 247, 254, 1)',
        },
      }}
    >
      {label}
    </Button>
  )
}

export default memo(ModalButton)
