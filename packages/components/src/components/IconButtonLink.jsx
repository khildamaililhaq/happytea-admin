import { IconButton } from '@mui/material'
import { Link } from 'react-router-dom'
import { forwardRef } from 'react'

const IconButtonLink = forwardRef((props, ref) => {
  return <IconButton {...props} component={Link} ref={ref} />
})

export default IconButtonLink
