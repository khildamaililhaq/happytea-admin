import { Fragment, memo, useMemo } from 'react'
import {
  Badge,
  Box,
  Button,
  ClickAwayListener,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Menu,
  Stack,
  Typography,
} from '@mui/material'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import { ScrollBox } from '@sanlog/components'
import { usePopupState } from 'material-ui-popup-state/hooks'
import dayjs from 'dayjs'
import parse from 'html-react-parser'
import { useHistory, useLocation, Redirect } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { notification } from '@api'

const path = {
  notification: '/',
}

function useNotification(data) {
  return useMemo(
    () => ({
      hydrated: true,
      list: data?.data,
      totalCount: data?.meta?.total_data,
      unreadCount: data?.meta?.unread_count,
      readOneNotification: ({ url }) => <Redirect to={`app/${url}`} />,
    }),
    [data]
  )
}

function NotificationPanel(props) {
  const client = useQueryClient()
  const fn = (id) => notification?.show?.(id)

  const mutation = useMutation(fn)
  const { mutate } = mutation
  const { data } = useQuery(['notification'], notification.index, { refetchInterval: 120000 })
  const { icon: IconComponent } = props
  const { anchorEl, isOpen, open, close } = usePopupState({
    variant: 'popper',
    popupId: 'notification-menu',
  })
  // eslint-disable-next-line max-len
  const { hydrated, list, totalCount, unreadCount } = useNotification(data?.data)

  const { pathname } = useLocation()
  const history = useHistory()

  function handleClickNotif(item) {
    mutate(item?.id)
    client.invalidateQueries('notification')
    history.push(item?.url)
  }
  function handleReadAllNotif() {}

  return (
    <Fragment>
      <ClickAwayListener
        onClickAway={(e) => {
          const className = e?.path?.[0]?.className
          if (className && `${className}`.includes('MuiBackdrop-root')) {
            close()
          }
          close()
        }}
        disableReactTree
      >
        <IconButton disabled={!hydrated} onClick={open} size="small">
          <Badge badgeContent={unreadCount} color="primary">
            {IconComponent}
          </Badge>
        </IconButton>
      </ClickAwayListener>
      <Menu
        // disablePortal
        anchorEl={anchorEl}
        open={isOpen}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          '& .MuiMenu-paper': {
            borderRadius: (theme) => theme.spacing(1),
          },
        }}
        PaperProps={{
          component: 'div',
          variant: 'outlined',
          elevation: 0,
          sx: {
            '& .MuiMenu-paper': {
              borderRadius: (theme) => theme.spacing(1),
            },
          },
        }}
        MenuListProps={{
          sx: {
            width: 380,
            padding: 0,
          },
        }}
      >
        <Stack>
          <Box
            sx={{
              padding: '8px 16px',
              fontSize: '1.2rem',
              boxShadow: 'rgb(0 0 0 / 15%) 0px 1px 1px 0px',
              color: 'rgba(0, 0, 0, 0.87)',
              zIndex: 1,
            }}
          >
            {unreadCount} Notifikasi Belum Dibaca
          </Box>
          <Box sx={{ height: 250 }}>
            <ScrollBox>
              <List component="div">
                {totalCount > 0 &&
                  list.map((item, index) => (
                    <Fragment key={item.id}>
                      {list.length > 1 && index > 0 && <Divider />}
                      <ListItem
                        button
                        onClick={(e) => {
                          e.preventDefault()
                        }}
                        sx={{
                          '&': {
                            backgroundColor: !item.is_open ? '#FFEAED' : '#FFFFFF',
                          },
                        }}
                      >
                        <ListItemText
                          sx={{
                            '&': {
                              marginTop: 0,
                              marginBottom: 0,
                            },
                          }}
                          primary={
                            <Fragment>
                              <Typography
                                sx={{
                                  color: '#676767',
                                  fontSize: '1rem',
                                  fontWeight: 600,
                                }}
                              >
                                {item.header}
                              </Typography>
                            </Fragment>
                          }
                          secondary={
                            <Fragment>
                              <Typography
                                component="div"
                                sx={{
                                  color: '#b1b1b1',
                                  fontSize: '0.875rem',
                                }}
                              >
                                {!!item.body && parse(item.body)}
                              </Typography>
                              <Typography
                                sx={{
                                  '&': {
                                    color: '#676767',
                                    fontSize: '0.875rem',
                                  },
                                }}
                              >
                                {dayjs(item.created_at)
                                  .locale('id')
                                  .format('dddd, DD MMMM YYYY. HH:MM')}
                              </Typography>
                            </Fragment>
                          }
                          variant="caption"
                          onClick={() => handleClickNotif(item)}
                          disableTypography
                        />
                      </ListItem>
                    </Fragment>
                  ))}
                {!(totalCount > 0) && (
                  <ListItem>
                    <ListItemText>Tidak Ada Notifikasi</ListItemText>
                  </ListItem>
                )}
              </List>
            </ScrollBox>
          </Box>
          <Stack
            direction="row"
            sx={{
              boxShadow: 'rgb(0 0 0 / 15%) 0px -1px 1px 0px',
              justifyContent: 'stretch',
              zIndex: 1,
            }}
          >
            <Button
              disabled={unreadCount < 1}
              type="button"
              variant="text"
              color="primary"
              onClick={handleReadAllNotif}
              sx={{
                '&.MuiButton-root': {
                  borderRadius: (theme) => theme.spacing(0),
                  flex: 1,
                  fontSize: '0.7rem',
                },
                '& .MuiButton-endIcon': {
                  margin: 0,
                  marginLeft: '5px',
                  '& .MuiSvgIcon-root': {
                    fontSize: '0.7rem',
                  },
                },
              }}
            >
              Tandai Semua Dibaca
            </Button>
            <Button
              sx={{
                '&.MuiButton-root': {
                  borderRadius: (theme) => theme.spacing(0),
                  flex: 1,
                  fontSize: '0.7rem',
                },
                '& .MuiButton-endIcon': {
                  margin: 0,
                  marginLeft: (theme) => theme.spacing(1),
                  '& .MuiSvgIcon-root': {
                    fontSize: '0.7rem',
                  },
                },
              }}
              disabled={pathname.startsWith(path.notification)}
              onClick={() => {
                history.push(path.notification)
                close()
              }}
              type="text"
              variant="text"
              color="primary"
              endIcon={<ArrowForwardIosIcon size="small" />}
            >
              Lihat Semua Notifikasi
            </Button>
          </Stack>
        </Stack>
      </Menu>
    </Fragment>
  )
}

export default memo(NotificationPanel)
