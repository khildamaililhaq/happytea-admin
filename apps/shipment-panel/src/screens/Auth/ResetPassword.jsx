/* eslint-disable no-unused-expressions */
import { Fragment, memo, useEffect, useState } from 'react'
import { Typography, Box, Zoom, TextField, Stack } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'

import { auth as api } from '@api'
import { useForm, useFormContext } from 'react-hook-form'
import { useDelay } from '@sanlog/dialog'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from 'react-query'
import useResetError from '@lib/useResetError'
import useAlert from '@lib/useAlert'
import ResetPasswordImage from '@assets/undraw-my-password.png'
import SuccesResetPasswordImage from '@assets/undraw-done.png'
import { Button } from '@sanlog/components'
import { Link } from 'react-router-dom'
import sx from './sx'
import FormWrapper from './FormWrapper'

const schema = yup
  .object({
    password: yup.string().required('Kata Sandi tidak boleh kosong').min(8, 'minimal 8 karakter'),
    password_confirmation: yup
      .string()
      .required('konfirmasi Kata Sandi tidak boleh kosong')
      .min(8, 'minimal 8 karakter'),
  })
  .required()

const useResetPassword = () => {
  const delay = useDelay()
  const mutation = useMutation(async (values) => {
    try {
      await api.ResetPassword(values)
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

  const { ref: passwordRef, ...passwordField } = register('password')
  const { ref: passwordConfirmationRef, ...passwordConfirmationField } =
    register('password_confirmation')

  return (
    <Fragment>
      <Zoom in={!isSuccess}>
        <Box
          component="form"
          noValidate
          onSubmit={handleSubmit(mutate)}
          sx={{ mt: 0, pt: 4, alignItems: 'center', display: 'flex', flexDirection: 'column' }}
        >
          <img src={ResetPasswordImage} alt="undraw reset password" height="150px" width="180px" />
          <Typography
            variant="h6"
            fontWeight="bold"
            marginBottom="16px"
            textAlign="center"
            marginTop="40px"
          >
            Atur Ulang Kata Sandi
          </Typography>
          <Typography fontSize="14px" lineHeight="19px" color="gray" textAlign="center">
            Silahkan masukkan kata sandi baru Anda menggunakan huruf atau angka minimal 8 karakter.
          </Typography>
          <alert.Component style={{ marginTop: '37px' }} />
          <TextField
            type="password"
            disabled={isLoading}
            required
            fullWidth
            autoComplete="off"
            autoFocus
            label="Kata Sandi Baru"
            variant="standard"
            sx={{ marginTop: '24px' }}
            InputProps={{
              inputProps: {
                spellCheck: false,
              },
            }}
            inputRef={passwordRef}
            {...passwordField}
            onChange={(e) => {
              passwordField?.onChange?.(e)
              trigger?.(passwordField?.name)
            }}
            helperText={
              errors?.password && (
                <Typography color="red" variant="caption">
                  {errors?.password?.message}
                </Typography>
              )
            }
          />{' '}
          <TextField
            disabled={isLoading}
            required
            type="password"
            fullWidth
            autoComplete="off"
            autoFocus
            label="Konfirmasi Kata Sandi"
            variant="standard"
            sx={{ marginTop: '24px', marginBottom: '32px' }}
            InputProps={{
              inputProps: {
                spellCheck: false,
              },
            }}
            inputRef={passwordConfirmationRef}
            {...passwordConfirmationField}
            onChange={(e) => {
              passwordConfirmationField?.onChange?.(e)
              trigger?.(passwordConfirmationField?.name)
            }}
            helperText={
              errors?.password_confirmation && (
                <Typography color="red" variant="caption">
                  {errors?.password_confirmation?.message}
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
      <img
        src={SuccesResetPasswordImage}
        alt="undraw reset password"
        height="150px"
        width="180px"
      />
      <Typography variant="h6" fontWeight="bold" marginTop="40px" marginBottom="16px">
        Berhasil Mengatur Ulang Kata Sandi!
      </Typography>
      <Typography fontSize={14} color="GrayText">
        Kata sandi Anda telah berhasil diatur ulang. Silahkan masuk menggunakan kata sandi baru
        Anda.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        sx={{ ...sx.loadingButton, marginTop: 2, fontWeight: 'bold' }}
        component={Link}
        to="/auth/login"
        fullWidth
      >
        Kembali ke Halaman Masuk
      </Button>
    </Stack>
  )
}

function ResetPassword() {
  const { error, isLoading, isSuccess, mutate, reset, isError } = useResetPassword()
  const [isFilled, setFilled] = useState(false)
  const alert = useAlert()

  useResetError(error, reset)

  const methods = useForm({
    defaultValues: { password: '', password_confirmation: '' },
    resolver: yupResolver(schema),
  })

  const isPasswordFilled = methods.watch('password') !== ''
  const isPasswordConfirmationFilled = methods.watch('password_confirmation') !== ''

  useEffect(() => {
    if (isPasswordFilled && isPasswordConfirmationFilled) {
      setFilled(true)
    }
  }, [isPasswordFilled, isPasswordConfirmationFilled])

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
    <FormWrapper methods={methods}>
      {isSuccess ? (
        <SuccessView />
      ) : (
        <Form alert={alert} isLoading={isLoading} mutate={mutate} isFilled={isFilled} />
      )}
    </FormWrapper>
  )
}

export default memo(ResetPassword)
