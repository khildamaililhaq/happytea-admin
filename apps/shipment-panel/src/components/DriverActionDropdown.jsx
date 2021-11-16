/* eslint-disable no-unused-expressions */
/* eslint-disable max-len */
import React, { memo } from 'react'
import { styled, alpha } from '@mui/material/styles'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import AddIcon from '@mui/icons-material/Add'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import { useHistory, useRouteMatch } from 'react-router'
import { Delete } from '@mui/icons-material'

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'right',
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color: theme.palette.mode === 'light' ? 'rgb(55, 65, 81)' : theme.palette.grey[300],
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px 0',
    },
    '& .MuiMenuItem-root': {
      '& .MuiSvgIcon-root': {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      '&:active': {
        backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
      },
    },
  },
}))

const ActionDropDown = ({ label = 'Aksi', ...props }) => {
  const [anchorEl, setAnchorEl] = React.useState(null)
  const history = useHistory()
  const route = useRouteMatch()
  const { id } = props?.cell?.row?.original
  const { handleDestroy } = props?.cell?.row?.original

  const open = Boolean(anchorEl)
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleCreateNew = () => {
    handleClose()
    history.push(`${route.path}/create-new-driver/${id}`)
  }

  const handleCreateExisting = () => {
    handleClose()
    history.push(`${route.path}/assign-to-driver/${id}`)
  }

  return (
    <div>
      <Button
        id="demo-customized-button"
        aria-controls="demo-customized-menu"
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        variant="outlined"
        disableElevation
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
      >
        {label}
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          'aria-labelledby': 'demo-customized-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem onClick={handleCreateNew} disableRipple>
          <AddIcon />
          Buat Driver Baru
        </MenuItem>
        <MenuItem onClick={handleCreateExisting} disableRipple>
          <PersonAddIcon />
          Tambah Ke Driver
        </MenuItem>
        <MenuItem onClick={handleDestroy} disableRipple>
          <Delete />
          Hapus
        </MenuItem>
      </StyledMenu>
    </div>
  )
}

export default memo(ActionDropDown)
