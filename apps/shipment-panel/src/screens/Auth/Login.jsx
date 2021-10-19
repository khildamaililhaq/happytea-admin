import { Fragment } from 'react'
import { Typography, Box, TextField, Button, IconButton } from '@mui/material'
import { useHistory, Link } from 'react-router-dom'
import {
  Email as EmailIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon, // eslint-disable-line no-unused-vars
  Lock as LockIcon,
} from '@mui/icons-material'
import path from '@config/path'
import { auth as api } from '@api'
import Layout from './Layout'
import sx from './sx'

export default function Login() {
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
    <Layout>
      <Box sx={sx.form_container}>
        <Typography component="h1" variant="h3" sx={sx.title}>
          Selamat Datang
        </Typography>
        <Typography component="h2" variant="h6" sx={sx.sub_title}>
          Silahkan Masuk Ke Panel Admin Sanlog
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
            InputProps={{
              inputProps: {
                spellCheck: false,
              },
              startAdornment: (
                <Fragment>
                  <EmailIcon color="primary" sx={sx.start_adornment} />
                </Fragment>
              ),
            }}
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
            InputProps={{
              inputProps: {
                spellCheck: false,
              },
              startAdornment: (
                <Fragment>
                  <LockIcon color="primary" sx={sx.start_adornment} />
                </Fragment>
              ),
              endAdornment: (
                <IconButton sx={sx.end_adornment_button} size="small">
                  <VisibilityIcon color="primary" />
                </IconButton>
              ),
            }}
          />
          <Box sx={sx.text_link_container}>
            <Typography component={Link} sx={sx.text_link} to={path.forgotPassword}>
              Lupa Password
            </Typography>
          </Box>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disableElevation
            sx={sx.login_button}
            onSubmit={handleSubmit}
            size="large"
          >
            Masuk
          </Button>
        </Box>
      </Box>
    </Layout>
  )
}
