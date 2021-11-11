/* eslint-disable no-unused-vars */
import { Grid } from '@mui/material'
import clsx from 'clsx'
import { memo } from 'react'
import sx from './sx'

const breakpoints = {
  xs: 12,
  sm: 12,
  md: 4,
  lg: 4,
  xl: 4,
}

function Layout(props) {
  const { children } = props
  return (
    <Grid container sx={sx.container}>
      <Grid item sx={sx.grid} {...breakpoints}>
        {children}
      </Grid>
      <Grid item sx={clsx(sx.grid, sx.hidden)} {...breakpoints} />
      <Grid item sx={clsx(sx.grid, sx.hidden)} {...breakpoints} />
    </Grid>
  )
}

export default memo(Layout)
