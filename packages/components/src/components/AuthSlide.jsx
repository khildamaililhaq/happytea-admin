import { useState, forwardRef } from 'react'
import { Stack, Typography, Box } from '@mui/material'
import SwipeableViews from 'react-swipeable-views'
import { autoPlay } from 'react-swipeable-views-utils'
import { SvgImage } from '@sanlog/components'
import { ReactComponent as man_delivery } from '@assets/man_delivery.svg'
import { ReactComponent as man_package } from '@assets/man_package.svg'
import { ReactComponent as man_scooter } from '@assets/man_scooter.svg'

const sx = {
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: '100%',
  },
  wrapper: {
    overflow: 'hidden',
    height: '100%',
    flex: 1,
    '& > .react-swipeable-view-container': {
      flex: 1,
    },
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    maxHeight: {
      xs: false,
      sm: '400px',
      md: '600px',
    },
    width: '100%',
    maxWidth: '100%',
    // p: 12,
  },
}

const AutoPlaySwipeableViews = autoPlay(SwipeableViews)

const AuthSlide = forwardRef((props, ref) => {
  const [state, setState] = useState({ index: 0 })

  const handleChangeIndex = (index) => {
    setState((prevState) => ({ ...prevState, index }))
  }

  return (
    <Stack sx={sx.wrapper} ref={ref}>
      <AutoPlaySwipeableViews
        enableMouseEvents
        index={state.index}
        onChangeIndex={handleChangeIndex}
      >
        <Stack sx={sx.slide}>
          <SvgImage icon={man_delivery} sx={sx.image} />
        </Stack>
        <Stack sx={sx.slide}>
          <SvgImage icon={man_package} sx={sx.image} />
        </Stack>
        <Stack sx={sx.slide}>
          <SvgImage icon={man_scooter} sx={sx.image} />
        </Stack>
      </AutoPlaySwipeableViews>
      <Typography variant="h5" mt={2}>
        Welcome on board
      </Typography>
      <Typography variant="body1" textAlign="center" my={1}>
        To keep connected with us please login with your personal info
      </Typography>
      <Stack justifyContent="center" alignItems="center" flexDirection="row">
        {Array.from({ length: 3 }, (v, k) => k).map((v) => (
          <Box
            key={v}
            onClick={() => handleChangeIndex(v)}
            component="button"
            sx={{
              backgroundColor: (theme) =>
                state.index === v ? theme.palette.primary.main : 'transparent',
              width: 24,
              height: 24,
              borderRadius: '50%',
              border: (theme) => `0.2rem solid ${theme.palette.primary.main}`,
              mx: 0.5,
              color: 'transparent',
            }}
          >
            {v}
          </Box>
        ))}
      </Stack>
    </Stack>
  )
})

export default AuthSlide
