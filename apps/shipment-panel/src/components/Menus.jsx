import { useMemo, memo } from 'react'
import {
  Box,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  alpha,
  Divider,
  Paper,
} from '@mui/material'
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material'
import { SvgImage, ButtonLink } from '@sanlog/components'
import { useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Sanlog as SanlogIcon } from '@sanlog/icons'
import path from '@config/path'
import example_people from '@assets/example_people.png'

const sx = {
  menu_container: {
    position: 'absolute',
    width: '100%',
    display: 'flex',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  menu_overflow: {
    width: '100%',
    overflowY: 'auto',
    position: 'relative',
    flex: 1,
    '&::-webkit-scrollbar': {
      width: 6,
      height: 6,
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: 'rgba(0,0,0,0.05)',
      // boxShadow: '1px 0px 2px 1px rgb(0, 0, 0, 0.1) inset',
    },
    '&::-webkit-scrollbar-thumb': {
      borderRadius: 0,
      backgroundColor: '#CCCCCC',
    },
  },
  menu: {
    position: 'absolute',
    width: '100%',
  },
  accordion: {
    '&:not(:last-child)': {
      borderBottom: 0,
    },
    '&:before': {
      display: 'none',
    },
  },
  accordion_summary: {
    '& .MuiAccordionSummary-content': {
      my: 1,
    },
    minHeight: '42px',
    borderBottom: (theme) => `1px solid ${theme.palette.grey[100]}`,
  },
  menu_button: {
    borderRadius: 0,
    borderBottom: (theme) => `1px solid ${theme.palette.grey[100]}`,
    justifyContent: 'flex-start',
    px: 2,
    py: 1,
    '& > .MuiTypography-root': {
      textTransform: 'capitalize',
      '&:first-child': {
        ml: 4,
      },
    },
    minHeight: '42px',
    color: (theme) => theme.palette.text.primary,
    '&.active': {
      backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.2),
      color: (theme) => theme.palette.primary.main,
    },
  },
  accordion_title: {},
  menu_icon: {
    mr: 1,
    width: 20,
    height: 20,
    mt: 0.2,
  },
}

function useMenuMapper() {
  const { pathname } = useLocation()
  const mapper = useMemo(
    () => (menu, index) => {
      const [title, icon, paths] = menu
      return Array.isArray(paths) ? (
        <Accordion key={index} sx={sx.accordion} disableGutters elevation={0} square>
          <AccordionSummary sx={sx.accordion_summary} expandIcon={<ExpandMoreIcon />}>
            <SvgImage sx={sx.menu_icon} icon={icon} />
            <Typography sx={sx.accordion_title}>{title}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ p: 0 }}>
            <Stack>
              {paths.map(([nestedTitle, nestedPath], nestedIndex) => (
                <ButtonLink
                  color="inherit"
                  sx={{
                    ...sx.menu_button,
                  }}
                  className={clsx(
                    nestedPath === pathname && pathname !== path.secureError404 && 'active'
                  )}
                  // eslint-disable-next-line react/no-array-index-key
                  key={nestedIndex}
                  to={nestedPath}
                >
                  <Typography component="span">{nestedTitle}</Typography>
                </ButtonLink>
              ))}
            </Stack>
          </AccordionDetails>
        </Accordion>
      ) : (
        <ButtonLink
          key={index}
          color="inherit"
          sx={sx.menu_button}
          to={paths}
          className={clsx(paths === pathname && 'active')}
        >
          <SvgImage sx={sx.menu_icon} icon={icon} />
          <Typography component="span">{title}</Typography>
        </ButtonLink>
      )
    },
    [pathname]
  )
  return mapper
}

function Menus(props) {
  const { menus: arrays } = props
  const mapper = useMenuMapper()
  return (
    <Stack sx={sx.menu_container}>
      <Stack sx={{ height: 58 }}>
        <Stack
          sx={{
            color: 'primary.main',
            justifyContent: 'center',
            alignItems: 'center',
            height: 10,
            flex: 1,
          }}
        >
          <Box component={SanlogIcon} sx={{ width: '100%', maxWidth: 200 }} />
        </Stack>
      </Stack>
      <Stack sx={{ pb: 1, pt: 0, justifyContent: 'center', alignItems: 'center' }}>
        <Paper
          component={Stack}
          sx={{
            width: 0.85,
            height: 90,
            borderRadius: 2,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'grey.100',
            borderColor: 'grey.200',
            my: 2,
          }}
          direction="row"
          variant="outlined"
        >
          <Box sx={{ width: 50, height: 50 }} component="img" src={example_people} />
          <Stack direction="column" sx={{ ml: 2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 'bold' }}>Name</Typography>
            <Typography sx={{ fontSize: 14 }}>Super Admin</Typography>
          </Stack>
        </Paper>
      </Stack>
      <Divider />
      <Box sx={sx.menu_overflow}>
        <Stack sx={sx.menu}>{arrays.map(mapper)}</Stack>
      </Box>
    </Stack>
  )
}

const MemoizedMenus = memo(Menus)

MemoizedMenus.displayName = 'Menu'

export default MemoizedMenus
