import { Box } from '@mui/system'
import React, { memo } from 'react'
import { FormProvider } from 'react-hook-form'
import StyledPaper from './StyledPaper'

const FormContainer = ({ children, methods, onSubmit }) => {
  return (
    <FormProvider {...methods}>
      <Box p={4}>
        <StyledPaper>
          <form onSubmit={methods.handleSubmit(onSubmit)}>{children}</form>
        </StyledPaper>
      </Box>
    </FormProvider>
  )
}

export default memo(FormContainer)
