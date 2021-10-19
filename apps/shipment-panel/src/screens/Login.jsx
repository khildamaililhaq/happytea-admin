/* eslint-disable no-unused-vars */
import { Fragment } from 'react'
import {
  Stack,
  Paper,
  Grid,
  Typography,
  Box,
  FormControlLabel,
  TextField,
  Button,
  Checkbox,
} from '@mui/material'
import { Sanlog as SanlogIcon } from '@sanlog/icons'
import { AuthSlide } from '@sanlog/components'
import { useHistory } from 'react-router-dom'
import path from '@config/path'
import { auth as api } from '@api'

const sx = {
  grid: {
    px: 4,
    py: {
      xs: 2,
      sm: 4,
    },
    backgroundColor: (theme) => theme.palette.grey[200],
    justifyContent: {
      xs: 'center',
      sm: 'flex-start',
    },
  },
  slide_container: { display: { xs: 'none', sm: 'block' } },
  grid_container: { height: '100vh' },
  logo_container: {
    color: (theme) => theme.palette.primary.main,
    // display: { xs: 'none', sm: 'flex' },
    '& > svg': {
      maxWidth: {
        sm: 240,
      },
    },
  },
  form_container: {
    my: 8,
    mx: 4,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  form: { mt: 1 },
  login_button: { mt: 3, mb: 2, borderRadius: 6 },
  register_button: {
    mt: 3,
    mb: 2,
    borderRadius: 6,
    borderColor: (theme) => theme.palette.primary.main,
    display: 'none',
  },
}

export default function SignInSide() {
  const { push } = useHistory()
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    ;(async () => {
      const result = await api.login({
        username: formData.get('email'),
        password: formData.get('password'),
      })
      console.log(result?.status) // eslint-disable-line
      console.log(result?.data) // eslint-disable-line
    })()
    push(path.dashboard)
  }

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
        <Grid item xs={12} sm={6} component={Paper} elevation={1} square>
          <Box sx={sx.form_container}>
            <Typography component="h1" variant="h3">
              Welcome Back
            </Typography>
            <Typography component="h1" variant="h5">
              Login to explore more about sanlog
            </Typography>
            <Box component="form" noValidate onSubmit={handleSubmit} sx={sx.form}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                autoComplete="email"
                autoFocus
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                id="password"
                autoComplete="current-password"
              />
              <FormControlLabel
                control={<Checkbox value="remember" color="primary" />}
                label="Remember me"
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disableElevation
                sx={sx.login_button}
                onSubmit={handleSubmit}
              >
                Log In
              </Button>
              <Button
                type="button"
                fullWidth
                variant="outlined"
                disableElevation
                sx={sx.register_button}
              >
                Registration
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Fragment>
  )
}
