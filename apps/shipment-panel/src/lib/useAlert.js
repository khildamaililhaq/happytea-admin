/* eslint-disable react/jsx-filename-extension */
import { Close } from '@mui/icons-material'
import { Alert, Collapse, IconButton, Typography } from '@mui/material'
import React, { memo, useState } from 'react'

const DURATION = 3000

const useAlert = () => {
  const [visible, setVisible] = useState(false)
  const [alertProps, setAlertProps] = useState({})

  const action = (type) => {
    switch (type) {
      default:
        return (
          <IconButton onClick={() => setVisible(false)}>
            <Close />
          </IconButton>
        )
    }
  }

  const Component = memo((props) => (
    <Collapse in={visible} timeout={alertProps.timeout || DURATION}>
      <Alert {...alertProps} {...props} action={!alertProps.autoHide && action(alertProps.action)}>
        <Typography variant="body">{alertProps.message}</Typography>
      </Alert>
    </Collapse>
  ))

  const renderAlert = ({ timeout = DURATION, autoHide = true, ...props }) => {
    setVisible(true)
    setAlertProps(props)

    if (autoHide) {
      setTimeout(() => {
        setVisible(false)
      }, timeout)
    }
  }

  return {
    show: renderAlert,
    Component,
  }
}

export default useAlert
