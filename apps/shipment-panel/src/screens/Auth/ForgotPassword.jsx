import { Fragment } from 'react'
import { Typography, Box, TextField, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import path from '@config/path'
import { auth as api } from '@api'
import { Email as EmailIcon, Check as CheckIcon } from '@mui/icons-material'
import Layout from './Layout'
import sx from './sx'

export default function ForgotPassword() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    ;(async () => {
      const result = await api.login({
        username: formData.get('email'),
      })
      console.log(result?.status) // eslint-disable-line
      console.log(result?.data) // eslint-disable-line
    })()
  }

  return (
    <Layout>
      <Box sx={sx.form_container}>
        <Typography component="h1" variant="h3" sx={sx.title}>
          Lupa Kata Sandi?
        </Typography>
        <Typography component="h1" variant="h6" sx={sx.sub_title}>
          Silahkan masukkan alamat email Anda. Kami akan mengirimkan tautan untuk mengatur ulang
          kata sandi Anda.
        </Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={sx.form}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="off"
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
              endAdornment: (
                <Fragment>
                  <CheckIcon color="primary" sx={sx.end_adornment} />
                </Fragment>
              ),
            }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disableElevation
            sx={sx.login_button}
            onSubmit={handleSubmit}
            size="large"
          >
            Kirim Email
          </Button>
          <Box sx={{ ...sx.text_link_container, justifyContent: 'center' }}>
            <Typography component={Link} sx={sx.text_link} to={path.login}>
              Kembali
            </Typography>
          </Box>
        </Box>
      </Box>
    </Layout>
  )
}
