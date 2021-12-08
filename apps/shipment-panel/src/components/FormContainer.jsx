import { Typography } from '@mui/material'
import { Box } from '@mui/system'
import React, { memo } from 'react'
import { FormProvider } from 'react-hook-form'
import StyledPaper from './StyledPaper'

const FormContainer = ({ children, methods, onSubmit, title }) => {
  return (
    <FormProvider {...methods}>
      <Box p={4}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px', marginBottom: 2 }}>
          {title}
        </Typography>
        <StyledPaper>
          <form onSubmit={methods.handleSubmit(onSubmit)}>{children}</form>
        </StyledPaper>
      </Box>
    </FormProvider>
  )
}

export default memo(FormContainer)
