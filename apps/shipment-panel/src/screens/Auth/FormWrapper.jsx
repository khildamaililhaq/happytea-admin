import { IconButton, Zoom } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'
import { FormProvider } from 'react-hook-form'
import { ReactComponent as SanlogIcon } from '@assets/sanlog-icon.svg'
import sx from './sx'

const FormWrapper = ({ children, methods }) => {
  return (
    <FormProvider {...methods}>
      <Zoom in>
        <Box sx={sx.formContainerForgotPassword}>
          <IconButton sx={sx.logo}>
            <SanlogIcon />
          </IconButton>
          {children}
        </Box>
      </Zoom>
    </FormProvider>
  )
}

export default FormWrapper
