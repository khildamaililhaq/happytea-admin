import { Fragment, memo, useState } from 'react'
import { Typography, Box, TextField, Zoom, Fade } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'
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
    password: yup.string().min(6, 'Password Minimal 6 Karakter').required('Wajib Di Isi'),
    confirm_password: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Konfirmasi Password Tidak Sama'),
  })
  .required('Wajib Di Isi')

function useResetPassword() {
  const params = useParams()
  const delay = useDelay()
  return useMutation(async (values) => {
    try {
      await api.resetPassword(params?.key, values)
      await delay(600)
    } catch (e) {
      await delay(600)
      throw e
    }
  })
}

function ResetPassword() {
  const [type, setType] = useState('password')
  const InputLabelProps = useInputLabelProps()

  const { error, mutate, reset, isError, isIdle, isLoading, isSuccess } = useResetPassword()

  const methods = useForm({
    defaultValues: { password: '', confirm_password: '' },
    resolver: yupResolver(schema),
  })

  useResetError(error, reset)

  const { errors } = methods.formState

  const { ref: passwordFieldRef, ...passwordField } = methods.register('password')
  const { ref: confirmPasswordFieldRef, ...confirmPasswordField } =
    methods.register('confirm_password')

  const passwordError = errors?.password?.message
  const confirmPasswordError = errors?.confirm_password?.message

  return (
    <FormProvider {...methods}>
      <Zoom in>
        <Box sx={sx.form_container}>
          <Typography component="h1" variant="h3" sx={sx.title}>
            {isSuccess && 'Berhasil'}
            {isLoading && 'Harap Tunggu'}
            {isError && 'Terjadi Kesalahan'}
            {isIdle && 'Reset Password'}
          </Typography>
          <Typography
            component="h2"
            variant="h6"
            sx={{
              ...sx.sub_title,
              textAlign: 'center',
              ...(isError || passwordError || confirmPasswordError
                ? { color: (theme) => theme.palette.error.main }
                : {}),
            }}
          >
            {isSuccess && 'Silahkan Login Dengan Password Baru'}
            {isLoading && 'Memproses Password Baru'}
            {isError && error?.response === undefined && error?.message && 'Gangguan Koneksi'}
            {isError &&
              error?.response &&
              (error?.response?.data?.message ?? 'Salah Memasukan Data')}
            {isIdle && !passwordError && !confirmPasswordError && 'Masukan Password Baru'}
            {passwordError || confirmPasswordError}
          </Typography>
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
          <Fade in={!isSuccess}>
            <Box component="form" noValidate onSubmit={methods.handleSubmit(mutate)} sx={sx.form}>
              <TextField
                disabled={isLoading}
                sx={{ mt: 3 }}
                required
                fullWidth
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
                      <KeyIcon color={isLoading ? 'disabled' : 'primary'} sx={sx.start_adornment} />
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
                inputRef={passwordFieldRef}
                {...passwordField}
              />
              <TextField
                disabled={isLoading}
                sx={{ mt: 5 }}
                required
                fullWidth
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
                      <KeyIcon color={isLoading ? 'disabled' : 'primary'} sx={sx.start_adornment} />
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
                inputRef={confirmPasswordFieldRef}
                {...confirmPasswordField}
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
                Simpan
              </LoadingButton>
            </Box>
          </Fade>
        </Box>
      </Zoom>
    </FormProvider>
  )
}

export default memo(ResetPassword)
