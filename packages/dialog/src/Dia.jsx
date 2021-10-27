import { useState, forwardRef, useImperativeHandle, useMemo, Fragment } from 'react'
import {
  Dialog,
  DialogContent,
  Button,
  Box,
  Stack,
  Typography,
  CircularProgress,
  Fade,
  Grow,
  Divider,
} from '@mui/material'
import useColors from './useColors'

import Icon from './Icon'
import useButtonSX from './useButtonSX'

const Transition = forwardRef((props, ref) => {
  return <Grow ref={ref} {...props} />
})

const ButtonTransition = forwardRef((props, ref) => {
  return <Fade ref={ref} {...props} />
})

const Dia = forwardRef((props, ref) => {
  const colors = useColors()

  const {
    onConfirm: handleConfirm = () => null,
    onCancel: handleCancel = () => null,
    onDeny: handleDeny = () => null,
    onClose: close,
    open,
  } = props

  const buttonSx = useButtonSX()

  const defaultOptions = useMemo(
    () => ({
      title: null,
      subTitle: null,
      footer: null,
      //
      showConfirm: false,
      confirmColor: colors.success,
      confirmText: 'Ya',
      confirmLoader: false,
      //
      showDeny: false,
      denyColor: colors.error,
      denyText: 'Tidak',
      denyLoader: false,
      //
      showCancel: false,
      cancelColor: colors.warning,
      cancelText: 'Batalkan',
      //
      reverse: false,
      loading: false,
      closeAllowed: true,
    }),
    [colors]
  )

  const [options, setOptions] = useState(defaultOptions)

  const startLoading = useMemo(
    () => () => {
      setOptions((prevOptions) => ({ ...prevOptions, loading: true }))
    },
    [setOptions]
  )

  const stopLoading = useMemo(
    () => () => {
      setOptions((prevOptions) => ({ ...prevOptions, loading: false }))
    },
    [setOptions]
  )

  const setIcon = useMemo(
    () => (icon) => {
      setOptions((prevOptions) => ({ ...prevOptions, icon }))
    },
    [setOptions]
  )

  const disableClose = useMemo(
    () => () => {
      setOptions((prevOptions) => ({ ...prevOptions, closeAllowed: false }))
    },
    []
  )

  const enableClose = useMemo(
    () => () => {
      setOptions((prevOptions) => ({ ...prevOptions, closeAllowed: true }))
    },
    []
  )

  const reset = useMemo(
    () => () => {
      setOptions(defaultOptions)
    },
    [setOptions, defaultOptions]
  )

  useImperativeHandle(ref, () => {
    return {
      disableClose,
      enableClose,
      startLoading,
      stopLoading,
      setIcon,
      setOptions,
      options,
      reset,
    }
  })

  const handleClose = useMemo(
    () =>
      (...[, reason]) => {
        //
        if (options?.closeAllowed)
          close({ escapeKeyDown: 'esc', backdropClick: 'backdrop' }[reason])
      },
    [close, options?.closeAllowed]
  )

  return (
    <Box ref={ref}>
      <Dialog
        PaperProps={{
          elevation: 0,
          sx: {
            borderRadius: (theme) => theme.spacing(1),
          },
        }}
        maxWidth="xs"
        fullWidth
        open={open}
        keepMounted={false}
        TransitionComponent={Transition}
        onClose={handleClose}
      >
        {!options?.icon && !options?.title && !options?.subTitle ? null : (
          <DialogContent sx={{ p: 2, m: 0, overflow: 'hidden' }}>
            {!!options?.icon && <Icon animate={open} type={options?.icon} />}
            {options?.title && (
              <Typography
                component="h2"
                textAlign="center"
                position="relative"
                fontSize={24}
                mb={0.5}
                sx={{ color: 'rgba(0,0,0,0.65)' }}
              >
                {options?.title}
              </Typography>
            )}
            {options?.subTitle && (
              <Typography
                component="p"
                textAlign="center"
                fontSize={20}
                sx={{ color: 'rgba(0,0,0,0.65)' }}
              >
                {options?.subTitle}
              </Typography>
            )}
          </DialogContent>
        )}
        <Stack
          direction={options?.reverse ? 'row' : 'row-reverse'}
          spacing={2}
          justifyContent="center"
          mt={2}
          mb={2}
          sx={{ height: 44 }}
        >
          <ButtonTransition in={options?.showConfirm}>
            <Stack
              sx={{
                ...(options?.showConfirm
                  ? { width: 100, height: 43 }
                  : { width: 0, height: 0, m: '0 !important' }),
              }}
              justifyContent="center"
              alignItems="center"
            >
              {options?.loading && options?.confirmLoader ? (
                <CircularProgress
                  size={36}
                  sx={{
                    '.MuiCircularProgress-svg': {
                      color: options?.confirmColor,
                    },
                  }}
                />
              ) : (
                <Button
                  disabled={options?.loading}
                  variant="contained"
                  aria-label="confirm"
                  disableElevation
                  sx={buttonSx(options?.confirmColor)}
                  onClick={handleConfirm}
                >
                  {options?.confirmText}
                </Button>
              )}
            </Stack>
          </ButtonTransition>
          <ButtonTransition in={options?.showDeny}>
            <Stack
              sx={{
                ...(options?.showDeny
                  ? { width: 100, height: 43 }
                  : { width: 0, height: 0, m: '0 !important' }),
              }}
              justifyContent="center"
              alignItems="center"
            >
              {options?.loading && options?.denyLoader ? (
                <CircularProgress
                  size={36}
                  sx={{
                    '.MuiCircularProgress-svg': {
                      color: options?.denyColor,
                    },
                  }}
                />
              ) : (
                <Button
                  disabled={options?.loading}
                  variant="contained"
                  aria-label="deny"
                  disableElevation
                  sx={buttonSx(options?.denyColor)}
                  onClick={handleDeny}
                >
                  {options?.denyText}
                </Button>
              )}
            </Stack>
          </ButtonTransition>
          <ButtonTransition in={options?.showCancel}>
            <Box
              sx={{
                ...(options?.showCancel
                  ? { width: 100, height: 43 }
                  : { width: 0, height: 0, m: '0 !important' }),
              }}
            >
              <Button
                disabled={options?.loading}
                variant="contained"
                color="error"
                aria-label="cancel"
                disableElevation
                sx={buttonSx(options?.cancelColor)}
                onClick={handleCancel}
              >
                {options?.cancelText}
              </Button>
            </Box>
          </ButtonTransition>
        </Stack>
        <Box>
          {options?.footer && (
            <Fragment>
              <Divider />
              <Typography textAlign="center" p={1} fontSize={14} borderTop="none">
                {options?.footer}
              </Typography>
            </Fragment>
          )}
        </Box>
      </Dialog>
    </Box>
  )
})

export default Dia
