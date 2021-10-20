import { Fragment, memo, useState } from 'react'
import { Typography, Box, TextField, Button, Alert, Fade, CircularProgress } from '@mui/material'
import { auth as api } from '@api'
import { ButtonLink } from '@sanlog/components'
import { ArrowBack as ArrowBackIcon, VpnKey as KeyIcon } from '@mui/icons-material'
import { useParams } from 'react-router-dom'
import useInputLabelProps from '@lib/useInputLabelProps'
import { useForm, FormProvider } from 'react-hook-form'
import { useDelay } from '@sanlog/dialog'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from 'react-query'
import useResetError from '@lib/useResetError'
import path from '@config/path'
import sx from './sx'
import TogglePassword from './TogglePassword'

const schema = yup
  .object({
    password: yup.string().min(6, 'Minimal 6 Karakter').required('Wajib Di Isi'),
    confirm_password: yup.string().min(6, 'Minimal 6 Karakter').required('Wajib Di Isi'),
  })
  .required()

function ResetPassword() {
  const params = useParams()
  const [type, setType] = useState('password')
  const InputLabelProps = useInputLabelProps()
  const delay = useDelay()

  const { error, mutate, reset, isError, isLoading, isSuccess } = useMutation(async (values) => {
    try {
      await api.resetPassword(params?.key, values)
      await delay(600)
    } catch (e) {
      await delay(600)
      throw e
    }
  })

  const methods = useForm({
    defaultValues: { password: '', confirm_password: '' },
    resolver: yupResolver(schema),
  })

  useResetError(error, reset)

  return (
    <FormProvider {...methods}>
      <Box sx={sx.form_container}>
        <Typography component="h1" variant="h3" sx={sx.title}>
          {isSuccess && 'Berhasil'}
          {isLoading && 'Harap Tunggu'}
          {!isSuccess && !isLoading && 'Reset Password'}
        </Typography>
        <Typography component="h2" variant="h6" sx={sx.sub_title}>
          {isSuccess && 'Silahkan Login Dengan Password Baru'}
          {isLoading && 'Memproses Password Baru'}
          {!isSuccess && !isLoading && 'Masukan Password Baru'}
        </Typography>
        {isError && (
          <Fade in={!!isError} {...(isError ? { timeout: 600 } : {})}>
            <Alert severity="error" sx={{ width: '100%' }}>
              {error?.response?.data?.message}
            </Alert>
          </Fade>
        )}
        <Fade in={!!isLoading} {...(isLoading ? { timeout: 600 } : {})}>
          <CircularProgress sx={isLoading ? { mt: 3 } : { display: 'none', height: '0px' }} />
        </Fade>
        <Fade in={!!isSuccess} {...(isSuccess ? { timeout: 600 } : {})}>
          <Box sx={isSuccess ? {} : { display: 'none' }}>
            <ButtonLink
              startIcon={<ArrowBackIcon />}
              variant="contained"
              to={path.login}
              disableElevation
            >
              Kembali
            </ButtonLink>
          </Box>
        </Fade>
        <Fade in={!isSuccess && !isLoading} {...(!isSuccess && !isLoading ? { timeout: 600 } : {})}>
          <Box component="form" noValidate onSubmit={methods.handleSubmit(mutate)} sx={sx.form}>
            <TextField
              disabled
              sx={{ mt: 3 }}
              required
              fullWidth
              name="password"
              label="Password"
              type={type}
              id="password"
              autoComplete="off"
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
              {...methods.register('password')}
            />
            <TextField
              sx={{ mt: 5 }}
              required
              fullWidth
              name="confirm_password"
              label="Konfirmasi Password"
              type={type}
              id="confirm_password"
              autoComplete="off"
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
              {...methods.register('confirm_password')}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disableElevation
              sx={sx.login_button}
              size="large"
            >
              Simpan
            </Button>
          </Box>
        </Fade>
      </Box>
    </FormProvider>
  )
}

export default memo(ResetPassword)
