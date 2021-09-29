import { Fragment } from 'react'
import { ButtonLink, MapViewer } from '@sanlog/components'
import { Box } from '@mui/material'
import { Sanlog as SanlogIcon } from '@sanlog/icons'
import env from '@config/env'

function Login() {
  return (
    <Fragment>
      <Box
        sx={{ color: (theme) => theme.palette.primary.main }}
        component={SanlogIcon}
      />
      <ButtonLink to="/">To Home</ButtonLink>
      Login
      <MapViewer mapboxApiAccessToken={env.MAPBOX_API_ACCESS_TOKEN} />
    </Fragment>
  )
}

export default Login
