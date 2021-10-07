import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { forwardRef } from 'react'

const ButtonLink = forwardRef((props, ref) => {
  return <Button {...props} component={Link} ref={ref} />
})

export default ButtonLink
