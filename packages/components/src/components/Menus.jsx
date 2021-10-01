/* eslint-disable react/no-array-index-key */

import { useMemo, memo } from 'react'
import {
  Box,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from '@mui/material'
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material'
import { SvgImage, ButtonLink } from '@sanlog/components'
import { useLocation } from 'react-router-dom'
import { alpha } from '@material-ui/core/styles'
import clsx from 'clsx'

const sx = {
  menu_container: {
    borderRight: (theme) => `1px solid ${theme.palette.grey[200]}`,
  },
  menu_overflow: {
    width: '250px',
    overflowY: 'auto',
    position: 'relative',
    flex: 1,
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
  menu_icon: {
    mr: 1,
    width: 24,
    height: 24,
  },
}

function useMenuMapper() {
  const { pathname } = useLocation()
  const mapper = useMemo(
    () => (menu, index) => {
      const [title, icon, paths] = menu
      return Array.isArray(paths) ? (
        <Accordion
          key={index}
          sx={sx.accordion}
          disableGutters
          elevation={0}
          square
        >
          <AccordionSummary
            sx={sx.accordion_summary}
            expandIcon={<ExpandMoreIcon />}
          >
            <SvgImage sx={sx.menu_icon} icon={icon} />
            <Typography>{title}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ p: 0 }}>
            <Stack>
              {paths.map(([nestedTitle, nestedPath], nestedIndex) => (
                <ButtonLink
                  color="inherit"
                  sx={{
                    ...sx.menu_button,
                  }}
                  className={clsx(nestedPath === pathname && 'active')}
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
      <Box sx={sx.menu_overflow}>
        <Stack sx={sx.menu}>{arrays.map(mapper)}</Stack>
      </Box>
    </Stack>
  )
}

export default memo(Menus)
