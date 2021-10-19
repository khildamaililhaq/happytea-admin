import { Fragment, memo, useState } from 'react'
import { Typography, Box, TextField, Button, Fade } from '@mui/material'
import { Link } from 'react-router-dom'
import { Email as EmailIcon, VpnKey as KeyIcon } from '@mui/icons-material'
import path from '@config/path'
import useAuth from '@lib/auth/useAuth'
import useInputLabelProps from '@lib/useInputLabelProps'
import sx from './sx'
import TogglePassword from './TogglePassword'

function Login() {
  const auth = useAuth()
  const [type, setType] = useState('password')
  const InputLabelProps = useInputLabelProps()

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    auth.logIn({
      username: formData.get('email'),
      password: formData.get('password'),
    })
  }

  return (
    <Fade in>
      <Box sx={sx.form_container}>
        <Typography component="h1" variant="h3" sx={sx.title}>
          Selamat Datang
        </Typography>
        <Typography component="h2" variant="h6" sx={sx.sub_title}>
          Silahkan Masuk Ke Panel Admin Sanlog
        </Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={sx.form}>
          <TextField
            sx={{ mt: 3 }}
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
            InputLabelProps={InputLabelProps}
            InputProps={{
              inputProps: {
                spellCheck: false,
              },
              sx: { mt: 1 },
              notched: false,
              startAdornment: (
                <Fragment>
                  <EmailIcon color="primary" sx={sx.start_adornment} />
                </Fragment>
              ),
            }}
          />
          <TextField
            sx={{ mt: 5 }}
            required
            fullWidth
            name="password"
            label="Password"
            type={type}
            id="password"
            autoComplete="current-password"
            InputLabelProps={InputLabelProps}
            InputProps={{
              inputProps: {
                spellCheck: false,
              },
              sx: { mt: 1 },
              notched: false,
              startAdornment: (
                <Fragment>
                  <KeyIcon color="primary" sx={sx.start_adornment} />
                </Fragment>
              ),
              endAdornment: (
                <TogglePassword
                  type={type}
                  onToggle={() => setType(type === 'password' ? 'type' : 'password')}
                  sx={sx.end_adornment_button}
                />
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
    </Fade>
  )
}

export default memo(Login)
