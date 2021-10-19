/* eslint-disable no-unused-vars */
import { Stack, Paper } from '@mui/material'
import { Sanlog as SanlogIcon } from '@sanlog/icons'
import { Menus, SvgImage, ProfileMenu, Content, NotificationPanel } from '@sanlog/components'
import menus from '@config/menus'
import { ReactComponent as BellsIcon } from '@assets/bells_icon.svg'
import useAuth from '@lib/auth/useAuth'

const sx = {
  outer: { width: '100%', height: '100vh' },
  inner: { width: '100%', height: '100vh' },
  bar: {},
  bar_paper: {
    py: 1,
    px: 2,
    borderBottom: (theme) => `1px solid ${theme.palette.grey[200]}`,
    display: 'flex',
  },
  bar_right_content: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  logo: {
    width: '150px',
    color: (theme) => theme.palette.primary.main,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    height: '100%',
  },
  bottom: {
    height: '100%',
    width: '100%',
    flex: 1,
  },
  content_main: {
    flex: 1,
    overflowY: 'auto',
    position: 'relative',
  },
}

function Layout(props) {
  const { children } = props
  const { logOut } = useAuth()
  return (
    <Stack sx={sx.outer}>
      <Stack sx={sx.inner}>
        <Stack sx={sx.bar}>
          <Paper sx={sx.bar_paper} elevation={0} square>
            <Stack sx={sx.logo}>
              <SanlogIcon />
            </Stack>
            <Stack sx={sx.bar_right_content} direction="row" spacing={1}>
              <NotificationPanel
                icon={<SvgImage sx={{ width: 33, height: 33 }} icon={BellsIcon} />}
              />
              <ProfileMenu onLogOut={() => logOut()} />
            </Stack>
          </Paper>
        </Stack>
        <Stack direction="row" sx={sx.bottom}>
          <Menus menus={menus} />
          <Content>{children}</Content>
        </Stack>
      </Stack>
    </Stack>
  )
}

export default Layout
