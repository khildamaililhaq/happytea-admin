/* eslint-disable no-console */
import { Fragment, memo, useState } from 'react'
import { Typography, Box, TextField, Zoom } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'
import { Link } from 'react-router-dom'
import { Email as EmailIcon, VpnKey as KeyIcon } from '@mui/icons-material'
import path from '@config/path'
import useAuth from '@lib/auth/useAuth'
import useInputLabelProps from '@lib/useInputLabelProps'
import { useForm, FormProvider } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from 'react-query'
import { auth as api } from '@api'
import { useDelay } from '@sanlog/dialog'
import useResetError from '@lib/useResetError'
import useDeepCompareEffect from 'use-deep-compare-effect'
import sx from './sx'
import TogglePassword from './TogglePassword'

const schema = yup
  .object({
    username: yup.string().email().required(),
    password: yup.string().required(),
  })
  .required()

const useLogin = () => {
  const auth = useAuth()
  const delay = useDelay()

  const mutation = useMutation(
    async (values) => {
      let result
      try {
        result = await api.login(values)
        await delay(600)
      } catch (e) {
        await delay(600)
        throw e
      }
      return result
    },
    {
      onError: (error) => {
        console.log(error?.response)
      },
    }
  )

  const { isSuccess, data } = mutation

  useDeepCompareEffect(() => {
    let active = true
    if (isSuccess) {
      ;(async () => {
        await delay(1800)
        if (active) auth.logIn(data?.data)
      })()
    }
    return () => {
      active = false
    }
  }, [delay, isSuccess, auth, data])

  return mutation
}

function Login() {
  const [type, setType] = useState('password')
  const InputLabelProps = useInputLabelProps()

  const { error, isError, isLoading, isSuccess, isIdle, mutate, reset } = useLogin()

  useResetError(error, reset)

  const methods = useForm({
    defaultValues: { username: '', password: '' },
    resolver: yupResolver(schema),
  })

  return (
    <FormProvider {...methods}>
      <Zoom in appear={false}>
        <Box sx={sx.form_container}>
          <Typography component="h1" variant="h3" sx={sx.title}>
            {isSuccess && 'Berhasil Masuk'}
            {isLoading && 'Harap Tunggu'}
            {isError && 'Perhatian'}
            {isIdle && 'Selamat Datang'}
          </Typography>
          <Typography
            component="h2"
            variant="h6"
            sx={{
              ...sx.sub_title,
              textAlign: 'center',
              ...(isError ? { color: (theme) => theme.palette.error.main } : {}),
            }}
          >
            {isSuccess && 'Mengarahkan Anda Ke Dashboard'}
            {isLoading && 'Melakuan Pengecekan'}
            {isError && error?.response === undefined && error?.message && 'Gangguan Koneksi'}
            {isError && error?.response && 'Kesalahan Di Email Atau Password'}
            {isIdle && 'Silahkan Masuk Ke Panel Admin Sanlog'}
          </Typography>
          <Zoom in={!isSuccess}>
            <Box component="form" noValidate onSubmit={methods.handleSubmit(mutate)} sx={sx.form}>
              <TextField
                disabled={isLoading || isSuccess}
                sx={{ mt: 3 }}
                required
                fullWidth
                label="Email"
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
                      <EmailIcon
                        color={isLoading || isSuccess ? 'disabled' : 'primary'}
                        sx={sx.start_adornment}
                      />
                    </Fragment>
                  ),
                }}
                {...methods.register('username')}
              />
              <TextField
                disabled={isLoading || isSuccess}
                sx={{ mt: 5 }}
                required
                fullWidth
                label="Password"
                type={type}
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
                      <KeyIcon
                        color={isLoading || isSuccess ? 'disabled' : 'primary'}
                        sx={sx.start_adornment}
                      />
                    </Fragment>
                  ),
                  endAdornment: (
                    <TogglePassword
                      disabled={isLoading}
                      type={type}
                      onToggle={() => setType(type === 'password' ? 'type' : 'password')}
                      sx={sx.end_adornment_button}
                    />
                  ),
                }}
                {...methods.register('password')}
              />
              <Box sx={sx.text_link_container}>
                <Typography
                  component={isLoading || isSuccess ? 'span' : Link}
                  sx={{
                    ...sx.text_link,
                    ...(isLoading || isSuccess
                      ? { color: (theme) => theme.palette.grey[500] }
                      : {}),
                  }}
                  to={path.forgotPassword}
                >
                  Lupa Password
                </Typography>
              </Box>
              <LoadingButton
                disabled={isSuccess}
                loading={isLoading}
                type="submit"
                fullWidth
                variant="contained"
                disableElevation
                sx={sx.login_button}
                size="large"
              >
                Masuk
              </LoadingButton>
            </Box>
          </Zoom>
        </Box>
      </Zoom>
    </FormProvider>
  )
}

export default memo(Login)
