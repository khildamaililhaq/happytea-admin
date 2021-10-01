import { forwardRef, useRef, useEffect, useCallback } from 'react'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import { REASONS } from '../utils/constants'
import useEventCallback from '../utils/useEventCallback'

const Snackbar = forwardRef((props, ref) => {
  const {
    children,
    autoHideDuration,
    ClickAwayListenerProps,
    disableWindowBlurListener = false,
    onClose,
    onMouseEnter,
    onMouseLeave,
    open,
    resumeHideDuration,
    ...other
  } = props

  const timerAutoHide = useRef()

  const handleClose = useEventCallback((...args) => {
    if (onClose) {
      onClose(...args)
    }
  })

  const setAutoHideTimer = useEventCallback((autoHideDurationParam) => {
    if (!onClose || autoHideDurationParam == null) {
      return
    }

    clearTimeout(timerAutoHide.current)
    timerAutoHide.current = setTimeout(() => {
      handleClose(null, REASONS.TIMEOUT)
    }, autoHideDurationParam)
  })

  useEffect(() => {
    if (open) {
      setAutoHideTimer(autoHideDuration)
    }

    return () => {
      clearTimeout(timerAutoHide.current)
    }
  }, [open, autoHideDuration, setAutoHideTimer])

  const handlePause = () => {
    clearTimeout(timerAutoHide.current)
  }

  const handleResume = useCallback(() => {
    if (autoHideDuration != null) {
      setAutoHideTimer(
        resumeHideDuration != null ? resumeHideDuration : autoHideDuration * 0.5
      )
    }
  }, [autoHideDuration, resumeHideDuration, setAutoHideTimer])

  const handleMouseEnter = (event) => {
    if (onMouseEnter) {
      onMouseEnter(event)
    }
    handlePause()
  }

  const handleMouseLeave = (event) => {
    if (onMouseLeave) {
      onMouseLeave(event)
    }
    handleResume()
  }

  const handleClickAway = (event) => {
    if (onClose) {
      onClose(event, REASONS.CLICKAWAY)
    }
  }

  useEffect(() => {
    if (!disableWindowBlurListener && open) {
      window.addEventListener('focus', handleResume)
      window.addEventListener('blur', handlePause)

      return () => {
        window.removeEventListener('focus', handleResume)
        window.removeEventListener('blur', handlePause)
      }
    }

    return undefined
  }, [disableWindowBlurListener, handleResume, open])

  return (
    <ClickAwayListener
      onClickAway={handleClickAway}
      {...ClickAwayListenerProps}
    >
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        ref={ref}
        {...other}
      >
        {children}
      </div>
    </ClickAwayListener>
  )
})

export default Snackbar
