import { memo, useMemo, useState, useEffect, useRef } from 'react'
import { Provider } from './DiaContext'

import Dia from './Dia'
import useDelay from './useDelay'
import useColors from './useColors'

function DiaProvider(props) {
  const colors = useColors()
  const { children } = props
  const [open, setOpen] = useState(false)
  const [options, setOptions] = useState()
  const [resolve, setResolve] = useState()
  const [afterConfirm, setAfterConfirm] = useState()
  const [afterDeny, setAfterDeny] = useState()
  const ref = useRef()
  const delay = useDelay()

  const startLoading = ref?.current?.startLoading
  const stopLoading = ref?.current?.stopLoading
  // const preventClose = ref?.current?.preventClose

  const close = useMemo(
    () => () => {
      setOpen(false)
    },
    []
  )

  useEffect(() => {
    let active = true
    if (active && options) {
      if (open && options) {
        ref?.current?.setOptions((prevOptions) => ({
          ...prevOptions,
          ...options,
        }))
      }
    }
    return () => {
      active = false
    }
  }, [options, open])

  const handleConfirm = async () => {
    let value = { confirmed: true }
    if (afterConfirm) {
      startLoading()
      value = await afterConfirm()
      stopLoading()
      setAfterConfirm(null)
    }
    resolve(value)
  }

  const handleCancel = async () => {
    const value = 'cancel'
    resolve(value)
  }

  const handleDeny = async () => {
    let value = { denied: true }
    if (afterDeny) {
      startLoading()
      value = await afterDeny()
      stopLoading()
      setAfterDeny(null)
    }
    resolve(value)
  }

  const handleClose = async (reason) => {
    resolve({ dismiss: true, reason })
  }

  const fire = useMemo(
    () => (args) => {
      const { afterConfirm: afterConfirmFn, afterDeny: afterDenyFn, ...argumentOptions } = args
      if (afterConfirmFn) {
        setAfterConfirm(() => afterConfirmFn)
        argumentOptions.showConfirm = true
        argumentOptions.confirmLoader = true
      }
      if (afterDenyFn) {
        setAfterDeny(() => afterDenyFn)
        argumentOptions.showDeny = true
        argumentOptions.denyLoader = true
      }
      //
      setOptions(argumentOptions)
      if (!open) setOpen(true)
      return new Promise((callback) => {
        setResolve(() => callback)
      })
    },
    [open]
  )

  return (
    <Provider value={{ fire, close, delay, colors }}>
      {children}
      <Dia
        ref={ref}
        open={open}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        onDeny={handleDeny}
        onClose={handleClose}
      />
    </Provider>
  )
}

export default memo(DiaProvider)
