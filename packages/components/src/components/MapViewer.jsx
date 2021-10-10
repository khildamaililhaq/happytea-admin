/* eslint-disable no-unused-vars */
import { useState, forwardRef, Component } from 'react'
import { Box } from '@mui/material'
import MapGL, {
  Marker,
  NavigationControl,
  FullscreenControl,
} from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import mapboxgl from 'mapbox-gl' // eslint-disable-line
import { SvgImage } from '@sanlog/components'
import { ReactComponent as PointerSVG } from './Pointer.svg'

// eslint-disable-next-line
mapboxgl.workerClass = require('worker-loader!mapbox-gl/dist/mapbox-gl-csp-worker').default

const Mgl = forwardRef(({ mapboxApiAccessToken, ...props }, ref) => {
  const navControlStyle = {
    right: 10,
    top: 10,
  }

  const fullscreenControlStyle = {
    right: 10,
    top: 100,
  }

  const [viewport, setViewport] = useState({
    latitude: -2.5,
    longitude: 117.9,
    zoom: 5,
    bearing: 0,
    pitch: 0,
  })

  return (
    <MapGL
      ref={ref}
      mapStyle="mapbox://styles/mapbox/streets-v9"
      onViewportChange={setViewport}
      mapboxApiAccessToken={mapboxApiAccessToken}
      {...viewport}
      {...props}
      width="100%"
      height="100%"
    >
      <FullscreenControl style={fullscreenControlStyle} />
      <NavigationControl style={navControlStyle} />
      <Marker
        latitude={-6.905977}
        longitude={107.613144}
        offsetLeft={-20}
        offsetTop={-10}
      >
        <SvgImage
          icon={PointerSVG}
          sx={{
            height: '50px',
            position: 'absolute',
            left: '-25px',
            top: '-50px',
            // transform: 'translate(-50%. -50%)',
          }}
        />
        <Box sx={{ width: '1px', height: '1px', backgroundColor: 'red' }} />
      </Marker>
      {/* <Marker
        latitude={-6.958229}
        longitude={107.633382}
        offsetLeft={-20}
        offsetTop={-10}
      >
        <SvgImage
          icon={PointerSVG}
          sx={{
            height: '50px',
            position: 'absolute',
            left: '-25px',
            top: '-50px',
            // transform: 'translate(-50%. -50%)',
          }}
        />
        <Box sx={{ width: '1px', height: '1px', backgroundColor: 'red' }} />
      </Marker> */}
    </MapGL>
  )
})

function MapViewer({ mapboxApiAccessToken, ...props }) {
  const mapViewerWrapperSX = {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    display: 'inline-flex',
    '& > *': {
      flex: 1,
    },
  }

  return (
    <Box sx={mapViewerWrapperSX}>
      <Box
        component={Mgl}
        mapboxApiAccessToken={mapboxApiAccessToken}
        {...props}
      />
    </Box>
  )
}

export default MapViewer
