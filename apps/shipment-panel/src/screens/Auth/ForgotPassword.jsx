/* eslint-disable no-unused-expressions */
import { Fragment, memo, useEffect, useState } from 'react'
import { Typography, Box, Zoom, TextField, IconButton } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'

import { Link } from 'react-router-dom'
import path from '@config/path'
import { auth as api } from '@api'
import { ButtonLink } from '@sanlog/components'
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material'
import { useForm, FormProvider } from 'react-hook-form'
import { useDelay } from '@sanlog/dialog'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from 'react-query'
import useResetError from '@lib/useResetError'
import { ReactComponent as SanlogIcon } from '@assets/sanlog-icon.svg'
import { useSnackbar } from '@sanlog/notistack'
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
  const { error, isLoading, isSuccess, mutate, reset, isError } = useForgotPassword()
  const { enqueueSnackbar } = useSnackbar()
  const [isFilled, setFilled] = useState(false)

  useResetError(error, reset)

  const methods = useForm({
    defaultValues: { email: '' },
    resolver: yupResolver(schema),
  })

  const { ref: passwordFieldRef, ...passwordField } = methods.register('email')

  const isEmailFilled = methods.watch('email') !== ''

  useEffect(() => {
    if (isEmailFilled) {
      setFilled(true)
    }
  }, [isEmailFilled])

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
      <Zoom in>
        <Box sx={sx.formContainerForgotPassword}>
          <IconButton sx={sx.logo}>
            <SanlogIcon />
          </IconButton>
          <Fragment>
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
                  label="Email"
                  variant="standard"
                  sx={{ marginBottom: 2 }}
                  InputProps={{
                    inputProps: {
                      spellCheck: false,
                    },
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
                  disabled={isLoading || !isFilled}
                  type="submit"
                  fullWidth
                  variant="contained"
                  disableElevation
                  sx={sx.loadingButton}
                  size="large"
                >
                  Kirim Email
                </LoadingButton>
                <Box sx={{ ...sx.text_link_container, justifyContent: 'center', marginTop: 2 }}>
                  <Typography
                    component={isLoading ? 'span' : Link}
                    sx={sx.txForgotPassword}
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
