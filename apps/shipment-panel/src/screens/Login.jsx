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

export default function SignInSide() {
  const { push } = useHistory()
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    // eslint-disable-next-line no-console
    console.log({
      email: data.get('email'),
      password: data.get('password'),
    })
    push(path.dashboard)
  }

  return (
    <Fragment>
      <Grid container component="main" sx={{ height: '100vh' }}>
        <Grid
          component={Stack}
          item
          xs={12}
          sm={6}
          sx={{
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
          }}
          flexDirection="column"
        >
          <Stack
            sx={{
              color: (theme) => theme.palette.primary.main,
              // display: { xs: 'none', sm: 'flex' },
              '& > svg': {
                maxWidth: {
                  sm: 240,
                },
              },
            }}
          >
            <SanlogIcon />
          </Stack>
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <AuthSlide />
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} component={Paper} elevation={1} square>
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Typography component="h1" variant="h3">
              Welcome Back
            </Typography>
            <Typography component="h1" variant="h5">
              Login to explore more about sanlog
            </Typography>
            <Box
              component="form"
              noValidate
              onSubmit={handleSubmit}
              sx={{ mt: 1 }}
            >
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
                sx={{ mt: 3, mb: 2, borderRadius: 6 }}
                onSubmit={handleSubmit}
              >
                Log In
              </Button>
              <Button
                type="button"
                fullWidth
                variant="outlined"
                disableElevation
                sx={{
                  mt: 3,
                  mb: 2,
                  borderRadius: 6,
                  borderColor: (theme) => theme.palette.primary.main,
                }}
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
