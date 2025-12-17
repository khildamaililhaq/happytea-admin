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
import SanlogIcon from '@assets/happytea.png'
import { useSnackbar } from '@sanlog/notistack'
import useAlert from '@lib/useAlert'
import sx from './sx'

const schema = yup
  .object({
    phone_number: yup.string().required('Nomor Handphone tidak boleh kosong'),
    password: yup.string().required('Password tidak boleh kosong'),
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
  const alert = useAlert()

  useResetError(error, reset)

  const methods = useForm({
    defaultValues: { phone_number: '', password: '' },
    resolver: yupResolver(schema),
  })

  const {
    formState: { errors },
  } = methods

  const isEmailFilled = methods.watch('phone_number') !== ''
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
    isError && alert.show({
      autoHide: false,
      timeout: 6000,
      severity: 'error',
      message: error?.response && 'Handphone Atau Password tidak ditemukan'})

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isError, isSuccess])

  return (
    <FormProvider {...methods}>
      <Zoom in appear={false}>
        <Box sx={sx.formContainer}>
          <IconButton sx={sx.logo}>
            <img src={SanlogIcon} width="180px" alt="Logo" />
          </IconButton>
          <Zoom in={!isSuccess}>
            <Box component="form" noValidate onSubmit={methods.handleSubmit(mutate)} sx={sx.form}>
              <alert.Component style={{ marginTop: '40px' }} />
              <TextField
                disabled={isLoading || isSuccess}
                sx={{ mt: 3 }}
                required
                fullWidth
                variant="standard"
                label="Nomor Handphone"
                autoFocus
                helperText={
                  errors?.phone_number && (
                    <Typography color="red" variant="caption">
                      {errors?.phone_number?.message}
                    </Typography>
                  )
                }
                {...methods.register('phone_number')}
              />
              <TextField
                disabled={isLoading || isSuccess}
                sx={{ mt: 5 }}
                required
                fullWidth
                label="Kata Sandi"
                type={type}
                variant="standard"
                helperText={
                  errors?.password && (
                    <Typography color="red" variant="caption">
                      {errors?.password?.message}
                    </Typography>
                  )
                }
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
