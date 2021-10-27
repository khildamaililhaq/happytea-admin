import { Fragment, memo } from 'react'
import { Typography, Box, Zoom, TextField } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'

import { Link } from 'react-router-dom'
import path from '@config/path'
import { auth as api } from '@api'
import { ButtonLink } from '@sanlog/components'
import {
  ArrowBack as ArrowBackIcon,
  Email as EmailIcon,
  Check as CheckIcon,
} from '@mui/icons-material'
import { useForm, FormProvider } from 'react-hook-form'
import { useDelay } from '@sanlog/dialog'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from 'react-query'
import useResetError from '@lib/useResetError'
import useInputLabelProps from '@lib/useInputLabelProps'
import sx from './sx'

const schema = yup
  .object({
    email: yup.string().email().required(),
  })
  .required()

const useForgotPassword = () => {
  const delay = useDelay()
  const mutation = useMutation(async (values) => {
    try {
      await api.forgotPassword(values)
      await delay(600)
    } catch (e) {
      await delay(600)
      throw e
    }
  })

  return mutation
}

function ForgotPassword() {
  const InputLabelProps = useInputLabelProps()

  const { error, isError, isLoading, isIdle, isSuccess, mutate, reset } = useForgotPassword()

  useResetError(error, reset)

  const methods = useForm({
    defaultValues: { email: '' },
    resolver: yupResolver(schema),
  })

  const { ref: passwordFieldRef, ...passwordField } = methods.register('email')

  const { isValid } = methods?.formState

  return (
    <FormProvider {...methods}>
      <Zoom in>
        <Box sx={sx.form_container}>
          <Fragment>
            <Typography component="h1" variant="h3" sx={sx.title}>
              {isSuccess && 'Permintaan Diterima'}
              {isLoading && 'Harap Tunggu'}
              {isIdle && 'Lupa Kata Sandi?'}
              {isError && 'Terjadi Kesalahan'}
            </Typography>
            <Typography
              component="h1"
              variant="h6"
              sx={{
                ...sx.sub_title,
                textAlign: 'center',
                ...(isError ? { color: (theme) => theme.palette.error.main } : {}),
              }}
            >
              {isSuccess && 'Email Beserta Petunjuk Reset Telah Di Kirim'}
              {isLoading && 'Permintaaan sedang di proses'}
              {isIdle && 'Kirim Petunjuk Reset Lewat Email'}
              {isError && error?.response === undefined && error?.message && 'Gangguan Koneksi'}
              {isError &&
                error?.response &&
                (error?.response?.data?.message ?? 'Salah Memasukan Data')}
            </Typography>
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
            <Zoom in={!isSuccess}>
              <Box
                component="form"
                noValidate
                onSubmit={methods.handleSubmit(mutate)}
                sx={{ ...sx.form, mt: 0 }}
              >
                <TextField
                  disabled={isLoading}
                  required
                  fullWidth
                  autoComplete="off"
                  autoFocus
                  InputLabelProps={InputLabelProps}
                  InputProps={{
                    inputProps: {
                      spellCheck: false,
                    },
                    notched: false,
                    startAdornment: (
                      <Fragment>
                        <EmailIcon
                          color={isLoading ? 'disabled' : 'primary'}
                          sx={sx.start_adornment}
                        />
                      </Fragment>
                    ),
                    endAdornment: (
                      <Fragment>
                        <CheckIcon
                          color={isLoading ? 'disabled' : 'primary'}
                          sx={{
                            ...sx.end_adornment,
                            ...(isValid ? {} : { visibility: 'hidden' }),
                          }}
                        />
                      </Fragment>
                    ),
                  }}
                  inputRef={passwordFieldRef}
                  {...passwordField}
                  onChange={(e) => {
                    passwordField?.onChange?.(e)
                    methods?.trigger?.(passwordField?.name)
                  }}
                />
                <LoadingButton
                  loading={isLoading}
                  type="submit"
                  fullWidth
                  variant="contained"
                  disableElevation
                  sx={sx.login_button}
                  size="large"
                >
                  Kirim Email
                </LoadingButton>
                <Box sx={{ ...sx.text_link_container, justifyContent: 'center' }}>
                  <Typography
                    component={isLoading ? 'span' : Link}
                    sx={{
                      ...sx.text_link,
                      ...(isLoading ? { color: (theme) => theme.palette.grey[500] } : {}),
                    }}
                    to={path.login}
                  >
                    Kembali
                  </Typography>
                </Box>
              </Box>
            </Zoom>
          </Fragment>
        </Box>
      </Zoom>
    </FormProvider>
  )
}

export default memo(ForgotPassword)
