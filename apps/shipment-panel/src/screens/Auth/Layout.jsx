import { Fragment, memo } from 'react'
import { Stack, Paper, Grid, Box, Fade } from '@mui/material'
import { Sanlog as SanlogIcon } from '@sanlog/icons'
// import { AuthSlide } from '@sanlog/components'
import { ReactComponent as LoginImage } from '@assets/login_image.svg'
import sx from './sx'

function Layout(props) {
  const { children } = props
  return (
    <Fragment>
      <Grid container component="main" sx={sx.grid_container}>
        <Grid component={Stack} item xs={12} sm={7} sx={sx.grid} flexDirection="column">
          <Stack sx={sx.logo_container}>
            <SanlogIcon />
          </Stack>
          <Box sx={sx.slide_container}>
            <Fade in>
              <Box component={LoginImage} />
            </Fade>
          </Box>
        </Grid>
        <Grid item xs={12} sm={5} component={Paper} elevation={1} square sx={sx.right_container}>
          {children}
        </Grid>
      </Grid>
    </Fragment>
  )
}

export default memo(Layout)
