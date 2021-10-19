import { Fragment } from 'react'
import { Stack, Paper, Grid, Box } from '@mui/material'
import { Sanlog as SanlogIcon } from '@sanlog/icons'
import { AuthSlide } from '@sanlog/components'
import sx from './sx'

export default function Layout(props) {
  const { children } = props
  return (
    <Fragment>
      <Grid container component="main" sx={sx.grid_container}>
        <Grid component={Stack} item xs={12} sm={6} sx={sx.grid} flexDirection="column">
          <Stack sx={sx.logo_container}>
            <SanlogIcon />
          </Stack>
          <Box sx={sx.slide_container}>
            <AuthSlide />
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} component={Paper} elevation={1} square sx={sx.right_container}>
          {children}
        </Grid>
      </Grid>
    </Fragment>
  )
}
