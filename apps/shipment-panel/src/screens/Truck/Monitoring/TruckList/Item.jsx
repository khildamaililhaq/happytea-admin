import { ListItem, ListItemAvatar, Avatar, ListItemText, Stack, Divider } from '@mui/material'
import React, { Fragment, memo } from 'react'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import SpeedIcon from '@mui/icons-material/Speed'

const Item = ({ primary, secondary }) => {
  return (
    <Fragment>
      <ListItem button>
        <ListItemAvatar>
          <Avatar>
            <LocalShippingIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText
          primary={primary}
          secondary={
            <Stack direction="row" alignItems="center">
              <SpeedIcon sx={{ marginRight: 1 }} />
              {secondary} Km/h
            </Stack>
          }
          primaryTypographyProps={{
            sx: { color: (theme) => theme.palette.success.main, fontWeight: 'bold' },
          }}
          secondaryTypographyProps={{
            sx: { color: '#aaaaaa' },
          }}
        />
      </ListItem>
      <Divider />
    </Fragment>
  )
}

export default memo(Item)
