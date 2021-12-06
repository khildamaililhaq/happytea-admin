/* eslint-disable consistent-return */
/* eslint-disable no-unused-vars */
import React, { useState, forwardRef, useEffect, useRef, memo } from 'react'
import { Box, Stack } from '@mui/material'
import MapGL, { NavigationControl, FullscreenControl, Source, Layer, Popup } from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import mapboxgl from 'mapbox-gl'
import env from '@config/env'
import { useQuery } from 'react-query'
import { truckMonitoring } from '@api'
import TruckIcon from '@assets/truck.png'
import * as dayjs from 'dayjs'

// eslint-disable-next-line
mapboxgl.workerClass = require('worker-loader!mapbox-gl/dist/mapbox-gl-csp-worker').default
const DEFAULT_INTERVAL = 600000

const Mgl = ({ mapboxApiAccessToken, ...props }) => {
  const { fetchInterval } = props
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
    zoom: 4,
    bearing: 0,
    pitch: 0,
  })

  const [geoJson, setGeoJson] = useState({
    type: 'FeatureCollection',
    features: [],
  })
  const [refetchInterval, setRefetchInterval] = useState(DEFAULT_INTERVAL)
  const [showPopup, setShowpopup] = useState(false)
  const [selectedFeature, setSelectedFeature] = useState()
  const mapRef = useRef()
  const map = mapRef?.current?.getMap()

  const togglePopup = (value) => setShowpopup(value)

  useQuery('truck-monitoring', () => truckMonitoring.index(), {
    onSuccess: (data) => {
      const geo = {
        type: 'FeatureCollection',
        features: data?.data,
      }
      setGeoJson(geo)
    },
    refetchInterval,
    refetchOnWindowFocus: true,
  })

  const layerStyle = {
    id: 'truck-monitoring',
    type: 'symbol',
    source: 'truck-monitoring-geojson',
    layout: {
      'icon-image': 'truck-icon',
      'icon-anchor': 'center',
      'icon-size': 0.2,
      'icon-allow-overlap': false,
    },
    paint: {
      'icon-color': '#B3131B',
    },
  }

  useEffect(() => {
    if (map) {
      map.loadImage(TruckIcon, (error, image) => {
        if (error) throw error
        if (!map.hasImage('truck-icon')) map.addImage('truck-icon', image, { sdf: true })
      })
    }
  }, [map])

  useEffect(() => {
    if (fetchInterval) {
      setRefetchInterval(fetchInterval)
    }
  }, [fetchInterval])

  const handleQueryFeatures = (e) => {
    const { point, lngLat } = e
    const features = mapRef.current.queryRenderedFeatures(point, {
      layers: ['truck-monitoring'],
    })

    if (!features.length) {
      setShowpopup(false)
      setSelectedFeature()
    } else {
      const feature = features[0]

      const data = JSON.parse(feature?.properties?.data)

      setShowpopup(true)
      setSelectedFeature({ lngLat, feature, data })
    }
  }

  const popupStyle = { fontSize: 14, maxWidth: 200, verticalAlign: 'top' }

  return (
    <React.Fragment>
      <MapGL
        ref={mapRef}
        mapStyle="mapbox://styles/mapbox/streets-v9"
        onViewportChange={setViewport}
        mapboxApiAccessToken={mapboxApiAccessToken}
        {...viewport}
        {...props}
        width="100%"
        height="600px"
        onClick={handleQueryFeatures}
      >
        <FullscreenControl style={fullscreenControlStyle} />
        <NavigationControl style={navControlStyle} showCompass={false} />
        <Source id="truck-monitoring-geojson" type="geojson" data={geoJson}>
          <Layer {...layerStyle} />
        </Source>
        {showPopup && selectedFeature && (
          <Popup
            latitude={selectedFeature?.lngLat[1]}
            longitude={selectedFeature?.lngLat[0]}
            closeButton
            closeOnClick={false}
            onClose={() => togglePopup(false)}
            anchor="top"
          >
            {selectedFeature?.data?.vin}
            <table>
              <tr>
                <td style={popupStyle}>IMEI</td>
                <td style={popupStyle}>: {selectedFeature?.data?.gps_imei}</td>
              </tr>
              <tr>
                <td style={popupStyle}>Update Terakhir</td>
                <td style={popupStyle}>
                  :{' '}
                  {dayjs(selectedFeature?.data?.updated_at)
                    .locale('id')
                    .format('d MMMM YYYY hh:mm')}
                </td>
              </tr>
              <tr>
                <td style={popupStyle}>Lokasi Terakhir</td>
                <td style={popupStyle}>: {selectedFeature?.data?.last_location}</td>
              </tr>
              {/* <tr>
                <td>Status</td>
                <td>: {selectedFeature?.data?.last_location}</td>
              </tr> */}
            </table>
          </Popup>
        )}
      </MapGL>
    </React.Fragment>
  )
}

function MapViewer({ ...props }) {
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

export default memo(MapViewer)
