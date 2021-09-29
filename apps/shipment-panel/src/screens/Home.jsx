import { Fragment } from 'react'
import { ButtonLink } from '@sanlog/components'
import { Stack } from '@mui/material'

function Home() {
  const sx = {
    root: {
      width: '100%',
      overflow: 'hidden',
      height: '100vh',
    },
    icon: {
      width: '100%',
      color: (theme) => theme.palette.primary.main,
      display: 'inline-block',
      '& > svg': {
        display: 'inline-block',
      },
    },
  }
  return (
    <Fragment>
      <Stack direction="row" sx={sx.root}>
        <Stack flex={1}>
          <ButtonLink variant="contained" disableElevation to="/login">
            To Login
          </ButtonLink>
          Home
        </Stack>
      </Stack>
    </Fragment>
  )
}

export default Home
