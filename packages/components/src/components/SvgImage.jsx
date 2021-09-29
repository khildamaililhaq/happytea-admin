import { forwardRef } from 'react'
import { Box } from '@mui/material'

export default forwardRef(({ icon: Icon, ...props }, ref) => {
  return (
    <Box
      {...props}
      ref={ref}
      component={({ sx, ...rest }) => <Icon {...rest} />}
    />
  )
})
