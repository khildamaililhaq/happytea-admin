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
  const { vin, status, h0, category, palette, driver_name } = item
  const dispatch = useDispatch()

  const onAddTruck = () => {
    dispatch(appendAssignment({ truck: item }))
  }

  return (
    <Fragment>
      <ListItem sx={sx.listItem}>
        {/* <ListItemAvatar>
          <Avatar color={palette} >
            <LocalShippingIcon />
          </Avatar>
        </ListItemAvatar> */}
        <ListItemText
          primary={`${item?.customer?.name} - ${item?.variant} (  ${item?.avl_delivery_qty} PCS )`}
          secondary={
            <Stack direction="row" alignItems="center">
              <CheckListIcon style={{ marginRight: 8 }} />
              {item?.address} - {item?.delivery_time}
            </Stack>
          }
          primaryTypographyProps={{
            sx: { color: palette, fontWeight: 'bold', fontSize: '13px' },
          }}
          secondaryTypographyProps={{
            sx: { color: '#aaaaaa', fontSize: '13px' },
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
