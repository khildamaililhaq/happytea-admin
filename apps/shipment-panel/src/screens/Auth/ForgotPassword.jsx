/* eslint-disable no-unused-expressions */
import { Fragment, memo, useEffect, useState } from 'react'
import { Typography, Box, Zoom, TextField, IconButton, Stack } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'

import { Link } from 'react-router-dom'
import { auth as api } from '@api'
import { Button } from '@sanlog/components'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'
import { useDelay } from '@sanlog/dialog'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from 'react-query'
import useResetError from '@lib/useResetError'
import { ReactComponent as SanlogIcon } from '@assets/sanlog-icon.svg'
import useAlert from '@lib/useAlert'
import { ReactComponent as MailSentIcon } from '@assets/mail-sent.svg'
import sx from './sx'

const schema = yup
  .object({
    email: yup.string().email('Email tidak valid').required('Email tidak boleh kosong'),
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

const Form = ({ isSuccess, mutate, isLoading, alert, isFilled }) => {
  const {
    handleSubmit,
    register,
    trigger,
    formState: { errors },
  } = useFormContext()

  const { ref: emailFieldRef, ...emailField } = register('email')
  return (
    <Fragment>
      <Zoom in={!isSuccess}>
        <Box
          component="form"
          noValidate
          onSubmit={handleSubmit(mutate)}
          sx={{ ...sx.form, mt: 0, pt: 4 }}
        >
          <Typography variant="h6" fontWeight="bold" marginBottom="16px">
            Lupa Kata Sandi?
          </Typography>
          <Typography variant="body" fontSize="12px" lineHeight="19px" color="gray">
            Silakan masukkan alamat email yang terkait dengan akun Anda dan Kami akan mengirim email
            kepada Anda tautan untuk mengatur ulang kata sandi Anda.
          </Typography>
          <alert.Component style={{ marginTop: '37px' }} />
          <TextField
            disabled={isLoading}
            required
            fullWidth
            autoComplete="off"
            autoFocus
            label="Email"
            variant="standard"
            sx={{ marginBottom: 2, marginTop: '24px' }}
            InputProps={{
              inputProps: {
                spellCheck: false,
              },
            }}
            inputRef={emailFieldRef}
            {...emailField}
            onChange={(e) => {
              emailField?.onChange?.(e)
              trigger?.(emailField?.name)
            }}
            helperText={
              errors?.email && (
                <Typography color="red" variant="caption">
                  {errors?.email?.message}
                </Typography>
              )
            }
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
            Atur Ulang Kata Sandi
          </LoadingButton>
        </Box>
      </Zoom>
    </Fragment>
  )
}

const SuccessView = () => {
  return (
    <Stack sx={sx.successViewContainer}>
      <MailSentIcon />
      <Typography variant="h6" fontWeight="bold" marginTop="40px" marginBottom="16px">
        Permintaan Berhasil Dikirim
      </Typography>
      <Typography fontSize={12} color="GrayText">
        Kami telah mengirimkan email konfirmasi ke{' '}
        <strong style={{ color: 'black' }}>dika.ramadhan@sanlog.id</strong> Silakan periksa kotak
        masuk atau folder spam email Anda.
      </Typography>
    </Stack>
  )
}

function ForgotPassword() {
  const { error, isLoading, isSuccess, mutate, reset, isError } = useForgotPassword()
  const [isFilled, setFilled] = useState(false)
  const alert = useAlert()

  useResetError(error, reset)

  const methods = useForm({
    defaultValues: { email: '' },
    resolver: yupResolver(schema),
  })

  const isEmailFilled = methods.watch('email') !== ''

  useEffect(() => {
    if (isEmailFilled) {
      setFilled(true)
    }
  }, [isEmailFilled])

  // prettier-ignore
  useEffect(() => {

    isError && alert.show({
      autoHide: false,
      timeout: 6000,
      severity: 'error',
      message: error?.response && 'Tidak ada alamat email yang sesuai dengan email yang Anda isi.'})

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isError, isSuccess])

  return (
    <FormProvider {...methods}>
      <Zoom in>
        <Box sx={sx.formContainerForgotPassword}>
          <IconButton sx={sx.logo}>
            <SanlogIcon />
          </IconButton>
          {isSuccess ? (
            <SuccessView />
          ) : (
            <Form alert={alert} isLoading={isLoading} mutate={mutate} isFilled={isFilled} />
          )}
          <Button
            color="primary"
            variant={isSuccess ? 'contained' : ''}
            component={Link}
            to="/auth/login"
            fullWidth
            style={{ marginTop: '10px' }}
          >
            Kembali
          </Button>
        </Box>
      </Zoom>
    </FormProvider>
  )
}

export default memo(ForgotPassword)
