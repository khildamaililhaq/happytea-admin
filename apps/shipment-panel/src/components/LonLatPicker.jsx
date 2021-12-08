/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
import { useState, forwardRef, useEffect, Fragment } from 'react'
import { Box, FormHelperText, Stack, Typography } from '@mui/material'
import MapGL, { Marker, NavigationControl, FullscreenControl } from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import mapboxgl from 'mapbox-gl'
import { SvgImage } from '@sanlog/components'
import { ReactComponent as PointerSVG } from '@assets/pointer.svg'
import env from '@config/env'
import { useFormContext } from 'react-hook-form'
import PlaceAutocomplete from './PlaceAutocomplete'

// eslint-disable-next-line
mapboxgl.workerClass = require('worker-loader!mapbox-gl/dist/mapbox-gl-csp-worker').default

const LATITUDE = -2.5
const LONGITUDE = 117.9
const ZOOM = 5
const navControlStyle = {
  right: 10,
  top: 10,
}

const fullscreenControlStyle = {
  right: 10,
  top: 100,
}

const LongLatText = ({ lngLat }) =>
  lngLat && (
    <Stack p={2}>
      <Typography fontSize={10}>lat: {lngLat[1]}</Typography>
      <Typography fontSize={10}>long: {lngLat[0]}</Typography>
    </Stack>
  )

const Mgl = forwardRef(({ mapboxApiAccessToken, ...props }, ref) => {
  const [viewport, setViewport] = useState({
    latitude: LATITUDE,
    longitude: LONGITUDE,
    zoom: ZOOM,
    bearing: 0,
    pitch: 0,
  })

  const { longName, latName, height } = props

  const {
    setValue,
    register,
    getValues,
    formState: { errors },
  } = useFormContext()
  const [lngLat, setLngLat] = useState(null)

  const onMapClick = (e) => {
    const { lngLat } = e
    setLngLat(lngLat)
    setValue('long', lngLat[0], { shouldValidate: true })
    setValue('lat', lngLat[1], { shouldValidate: true })
  }

  useEffect(() => {
    if (getValues(latName || 'lat') && getValues(longName, 'long')) {
      setLngLat([parseFloat(getValues(longName, 'long')), parseFloat(getValues(latName || 'lat'))])
      setViewport({
        ...viewport,
        latitude: parseFloat(getValues(latName || 'lat')),
        longitude: parseFloat(getValues(longName, 'long')),
      })
    }
  }, [getValues(latName || 'lat'), getValues(longName, 'long')])

  const handlePlaceAutocompleteChange = (value) => {
    if (value) {
      setViewport({
        ...viewport,
        latitude: value?.geometry?.coordinates[1],
        longitude: value?.geometry?.coordinates[0],
        zoom: 12,
      })
    } else {
      setViewport({
        ...viewport,
        latitude: LATITUDE,
        longitude: LONGITUDE,
        zoom: ZOOM,
      })
    }
  }

  return (
    <Fragment>
      <Box
        height="100%"
        width="100%"
        border={errors[latName || 'lat'] && 2}
        borderColor={errors[latName || 'lat'] && 'red'}
        style={{ position: 'relative' }}
      >
        <PlaceAutocomplete onChange={handlePlaceAutocompleteChange} />
        <MapGL
          ref={ref}
          mapStyle="mapbox://styles/mapbox/streets-v9"
          onViewportChange={setViewport}
          mapboxApiAccessToken={mapboxApiAccessToken}
          {...viewport}
          {...props}
          width="100%"
          height={height || '374px'}
          onClick={onMapClick}
          custom
        >
          <FullscreenControl style={fullscreenControlStyle} />
          <NavigationControl style={navControlStyle} />
          {errors[latName || 'lat'] && (
            <FormHelperText sx={{ color: 'red', paddingLeft: 2 }}>
              {errors[latName || 'lat'].message}
            </FormHelperText>
          )}
          <LongLatText lngLat={lngLat} />
          {lngLat && (
            <Marker latitude={lngLat[1]} longitude={lngLat[0]} offsetLeft={-25} offsetTop={-50}>
              <SvgImage
                icon={PointerSVG}
                sx={{
                  height: '50px',
                  position: 'absolute',
                }}
              />
            </Marker>
          )}
        </MapGL>
      </Box>
      <input name={'long' || longName} type="text" {...register('long')} hidden />
      <input name={'lat' || latName} type="text" {...register('lat')} hidden />
    </Fragment>
  )
})

function MapViewer(props) {
  const mapViewerWrapperSX = {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    display: 'inline-flex',
    '& > *': {
      flex: 1,
    },
  }

  const mapboxApiAccessToken = env.MAPBOX_API_ACCESS_TOKEN

  return (
    <Box sx={mapViewerWrapperSX}>
      <Mgl mapboxApiAccessToken={mapboxApiAccessToken} {...props} />
    </Box>
  )
}

export default MapViewer
