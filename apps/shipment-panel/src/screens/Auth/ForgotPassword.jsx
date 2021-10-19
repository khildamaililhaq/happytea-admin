import { Fragment, memo, useMemo, useEffect } from 'react'
import { Typography, Box, Button, Alert, Fade, CircularProgress } from '@mui/material'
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
import EmailInput from './EmailInput'
import sx from './sx'

const schema = yup
  .object({
    email: yup.string().email().required(),
  })
  .required()

function ForgotPassword() {
  const delay = useDelay()

  const { error, isError, isLoading, isSuccess, mutate, reset } = useMutation(async (values) => {
    try {
      await api.forgotPassword(values)
      await delay(600)
    } catch (e) {
      await delay(600)
      throw e
    }
  })

  useEffect(() => {
    let active = true
    if (error) {
      setTimeout(() => {
        if (active) {
          reset()
        }
      }, 2400)
    }
    return () => {
      active = false
    }
  }, [error, reset])

  const methods = useForm({
    defaultValues: { email: '' },
    resolver: yupResolver(schema),
  })

  const { isDirty, isValid } = methods?.formState
  const valid = useMemo(() => isDirty && isValid, [isDirty, isValid])

  return (
    <FormProvider {...methods}>
      <Fade in>
        <Box sx={sx.form_container}>
          <Fragment>
            <Typography component="h1" variant="h3" sx={sx.title}>
              {isSuccess && 'Permintaan Diterima'}
              {isLoading && 'Harap Tunggu'}
              {!isSuccess && !isLoading && 'Lupa Kata Sandi?'}
            </Typography>
            <Typography component="h1" variant="h6" sx={{ ...sx.sub_title, textAlign: 'center' }}>
              {isSuccess &&
                'Kami akan segera mengirimkan tautan pengaturan kata sandi ke email anda.'}
              {isLoading && 'Permintaaan sedang di proses'}
              {!isSuccess &&
                !isLoading &&
                'Silahkan masukkan alamat email untuk melakukan pengaturan ulang kata sandi.'}
            </Typography>
            <Fade in={!!isLoading} {...(isLoading ? { timeout: 600 } : {})}>
              <CircularProgress sx={isLoading ? { mt: 2 } : { display: 'none', height: '0px' }} />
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
            <Fade in={isError} {...(isError ? { timeout: 600 } : {})}>
              <Alert
                icon={false}
                severity="error"
                sx={isError ? { width: '100%', mt: 2 } : { display: 'none', padding: 0 }}
              >
                {error?.response?.data?.message}
              </Alert>
            </Fade>
            <Fade
              in={!isSuccess && !isLoading}
              {...(!isSuccess && !isLoading ? { timeout: 600 } : {})}
            >
              <Box
                component="form"
                noValidate
                onSubmit={methods.handleSubmit(mutate)}
                sx={{ ...sx.form, mt: 0 }}
              >
                <EmailInput disabled={isError} />
                <Button
                  disabled={!valid || error}
                  type="submit"
                  fullWidth
                  variant="contained"
                  disableElevation
                  sx={sx.login_button}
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
            </Fade>
          </Fragment>
        </Box>
      </Fade>
    </FormProvider>
  )
}

export default memo(ForgotPassword)
