import { Fragment } from 'react'
import {
  Avatar,
  ClickAwayListener,
  Divider,
  IconButton,
  ListItemAvatar,
  ListItemText,
  Menu,
  MenuItem,
} from '@mui/material'
import { usePopupState } from 'material-ui-popup-state/hooks'

import LogoutIcon from '@mui/icons-material/Logout'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import PasswordIcon from '@mui/icons-material/Password'
import { useHistory } from 'react-router-dom'
import path from '@config/path'

export default function ProfileMenu() {
  const { anchorEl, isOpen, open, close } = usePopupState({
    variant: 'popper',
    popupId: 'profile-menu',
  })
  const history = useHistory()

  const sx = {
    icon_button: {
      '&': {
        height: 42,
        width: 42,
        boxShadow: 'none',
      },
    },
    menu: {
      '& .MuiMenu-paper': {
        borderRadius: (theme) => theme.spacing(1),
      },
    },
    menu_paper: {
      '& .MuiMenu-paper': {
        borderRadius: (theme) => theme.spacing(1),
      },
    },
  }

  const handleClickLogout = async () => {
    history.push(path.login)
    close()
  }

  const handleClickChangePassword = () => {
    history.push(path.dashboard)
    close()
  }

  const handleClickProfile = () => {
    history.push(path.dashboard)
    close()
  }

  return (
    <Fragment>
      <ClickAwayListener onClickAway={close}>
        <IconButton
          color="primary"
          size="small"
          onClick={open}
          sx={sx.icon_button}
        >
          <Avatar>SA</Avatar>
        </IconButton>
      </ClickAwayListener>
      <Menu
        anchorEl={anchorEl}
        open={isOpen}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        sx={sx.menu}
        PaperProps={{
          component: 'div',
          variant: 'outlined',
          elevation: 0,
          sx: sx.menu_paper,
        }}
      >
        <MenuItem onClick={handleClickProfile}>
          <ListItemAvatar>
            <Avatar>
              <AccountCircleIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Profile" secondary="Lihat Dan Ubah Profil" />
        </MenuItem>
        <MenuItem onClick={handleClickChangePassword}>
          <ListItemAvatar>
            <Avatar>
              <PasswordIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Kata Sandi" secondary="Ubah Kata Sandi" />
        </MenuItem>
        <Divider component="li" />
        <MenuItem onClick={handleClickLogout}>
          <ListItemAvatar>
            <Avatar>
              <LogoutIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Log Out" />
        </MenuItem>
      </Menu>
    </Fragment>
  )
}
