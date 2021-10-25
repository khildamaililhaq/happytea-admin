import { Stack, Paper, IconButton, SwipeableDrawer, Zoom } from '@mui/material'
import { SvgImage, ProfileMenu, Content, NotificationPanel } from '@sanlog/components'
import menus from '@config/menus'
import Menus from '@components/Menus'
import { ReactComponent as BellsIcon } from '@assets/bells_icon.svg'
import useAuth from '@lib/auth/useAuth'
import useUi from '@lib/ui/useUi'
import { Menu as MenuIcon } from '@mui/icons-material'
import uiConfig from '@config/ui'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'

const sx = {
  outer: { width: '100%', height: '100vh', position: 'relative' },
  inner: { width: '100%', height: '100vh', flex: 1 },
  bar: {
    paddingBottom: '1px',
  },
  bar_paper: {
    py: 1,
    px: 2,
    display: 'flex',
    boxShadow: '0 1px 1px 0 rgb(0, 0, 0, 0.1)',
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
    justifyContent: 'flex-start',
  },
  content: {
    flex: 1,
    height: '100%',
  },
  bottom: {
    height: '100%',
    width: '100%',
    flex: 1,
    overflow: 'hidden',
  },
  content_main: {
    flex: 1,
    overflowY: 'auto',
    position: 'relative',
  },
  drawer: {
    width: uiConfig.sideNavWidth,
    flexShrink: 0,
    '& .MuiDrawer-paper': {
      width: uiConfig.sideNavWidth,
      boxSizing: 'border-box',
    },
  },
  notification_icon: { width: 33, height: 33 },
  toggle_button: {},
}

function useLgDown() {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.down('lg'))
}

function Layout(props) {
  const { children } = props
  const { logOut } = useAuth()
  const { toggleSideNav, isSideNavIsOpen, closeSideNav } = useUi()
  const lgDown = useLgDown()
  return (
    <Stack sx={sx.outer} direction="row">
      <SwipeableDrawer
        sx={sx.drawer}
        variant={lgDown ? 'temporary' : 'permanent'}
        anchor="left"
        open={isSideNavIsOpen}
        onClose={closeSideNav}
      >
        <Menus menus={menus} />
      </SwipeableDrawer>
      <Stack component="main" sx={sx.inner}>
        <Stack sx={sx.bar}>
          <Paper sx={sx.bar_paper} elevation={0} square>
            <Stack sx={sx.logo} direction="row">
              <Zoom in>
                <IconButton
                  sx={{ ...sx.toggle_button, display: lgDown ? 'inline-flex' : 'none' }}
                  onClick={toggleSideNav}
                >
                  <MenuIcon />
                </IconButton>
              </Zoom>
            </Stack>
            <Stack sx={sx.bar_right_content} direction="row" spacing={1}>
              <NotificationPanel icon={<SvgImage sx={sx.notification_icon} icon={BellsIcon} />} />
              <ProfileMenu onLogOut={logOut} />
            </Stack>
          </Paper>
        </Stack>
        <Stack direction="row" sx={sx.bottom}>
          <Content>{children}</Content>
        </Stack>
      </Stack>
    </Stack>
  )
}

export default Layout
