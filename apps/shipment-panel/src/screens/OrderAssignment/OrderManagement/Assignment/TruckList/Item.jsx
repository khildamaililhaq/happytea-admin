/* eslint-disable no-unused-vars */
import {
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Stack,
  Divider,
  IconButton,
  Tooltip,
} from '@mui/material'
import React, { Fragment, memo, useMemo } from 'react'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import { ReactComponent as CheckListIcon } from '@assets/check-list.svg'
import { ReactComponent as AssignmentIcon } from '@assets/assignment-right.svg'
import { useDispatch } from 'react-redux'
import { appendAssignment } from '@lib/assignment/assignmentSlice'
import { useQueryClient } from 'react-query'

const sx = {
  listItem: {
    display: 'flex',
    alignItems: 'center',
    width: '100% !important',
  },
}

const Item = ({ item }) => {
  const { vin, status } = item
  const dispatch = useDispatch()

  const onAddTruck = () => {
    dispatch(appendAssignment({ truck: item }))
  }

  return (
    <Fragment>
      <ListItem sx={sx.listItem}>
        <ListItemAvatar>
          <Avatar>
            <LocalShippingIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText
          primary={vin}
          secondary={
            <Stack direction="row" alignItems="center">
              <CheckListIcon style={{ marginRight: 8 }} />
              {status}
            </Stack>
          }
          primaryTypographyProps={{
            sx: { color: (theme) => theme.palette.success.main, fontWeight: 'bold' },
          }}
          secondaryTypographyProps={{
            sx: { color: '#aaaaaa' },
          }}
        />
        <Tooltip title="Assign Truk">
          <IconButton edge="end" onClick={onAddTruck}>
            <AssignmentIcon />
          </IconButton>
        </Tooltip>
      </ListItem>
      <Divider />
    </Fragment>
  )
}

export default memo(Item)
