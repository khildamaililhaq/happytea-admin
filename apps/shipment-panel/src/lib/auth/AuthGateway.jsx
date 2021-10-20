/* eslint-disable no-unused-vars */
import { Fragment, memo } from 'react'
import useAuth from '@lib/auth/useAuth'
import { useLocation } from 'react-router-dom'

function AuthGateway(props) {
  const { children } = props
  const { pathname } = useLocation()
  const { hydrated, boot } = useAuth()
  return hydrated && boot && <Fragment>{children}</Fragment>
}

export default memo(AuthGateway)
