/* eslint-disable max-len */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-console */
import { memo, useEffect, useState } from 'react'
import {
  Typography,
  Box,
  TextField,
  Zoom,
  IconButton,
  FormControlLabel,
  Checkbox,
} from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'
import { Link } from 'react-router-dom'
import path from '@config/path'
import useAuth from '@lib/auth/useAuth'
import { useForm, FormProvider } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from 'react-query'
import { auth as api } from '@api'
import { useDelay } from '@sanlog/dialog'
import useResetError from '@lib/useResetError'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { ReactComponent as SanlogIcon } from '@assets/sanlog-icon.svg'
import { useSnackbar } from '@sanlog/notistack'
import sx from './sx'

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
  const [isFilled, setFilled] = useState(false)
  const { error, isError, isLoading, isSuccess, mutate, reset } = useLogin()
  const { enqueueSnackbar } = useSnackbar()

  useResetError(error, reset)

  const methods = useForm({
    defaultValues: { username: '', password: '' },
    resolver: yupResolver(schema),
  })

  const isEmailFilled = methods.watch('username') !== ''
  const isPasswordFilled = methods.watch('password') !== ''

  useEffect(() => {
    if (isEmailFilled && isPasswordFilled) {
      setFilled(true)
    }
  }, [isEmailFilled, isPasswordFilled])

  // prettier-ignore
  useEffect(() => {
    const option = {
      variant: isSuccess ? 'success' : 'error',
    }

    isSuccess && enqueueSnackbar('Berhasil login', option)
    isError && enqueueSnackbar(error?.response && 'Email Atau Password tidak ditemukan', option)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isError, isSuccess])

  return (
    <FormProvider {...methods}>
      <Zoom in appear={false}>
        <Box sx={sx.formContainer}>
          <IconButton sx={sx.logo}>
            <SanlogIcon />
          </IconButton>
          <Zoom in={!isSuccess}>
            <Box component="form" noValidate onSubmit={methods.handleSubmit(mutate)} sx={sx.form}>
              <TextField
                disabled={isLoading || isSuccess}
                sx={{ mt: 3 }}
                required
                fullWidth
                variant="standard"
                label="Email"
                autoFocus
                {...methods.register('username')}
              />
              <TextField
                disabled={isLoading || isSuccess}
                sx={{ mt: 5 }}
                required
                fullWidth
                label="Password"
                type={type}
                variant="standard"
                {...methods.register('password')}
              />
              <Box sx={sx.forgotPasswordContainer}>
                <FormControlLabel
                  label="Tampil Kata Sandi"
                  sx={sx.txShowPassword}
                  control={
                    <Checkbox onChange={() => setType(type === 'password' ? 'text' : 'password')} />
                  }
                />
                <Typography
                  component={isLoading || isSuccess ? 'span' : Link}
                  sx={sx.txForgotPassword}
                  to={path.forgotPassword}
                >
                  Lupa Kata Sandi?
                </Typography>
              </Box>
              <LoadingButton
                disabled={isSuccess || !isFilled}
                loading={isLoading}
                type="submit"
                fullWidth
                color="primary"
                variant="contained"
                disableElevation
                size="large"
                sx={sx.loadingButton}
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
