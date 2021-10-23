import { Fragment, memo } from 'react'
import useAuth from '@lib/auth/useAuth'

function AuthGateway(props) {
  const { children } = props
  const { hydrated, boot } = useAuth()
  return hydrated && boot && <Fragment>{children}</Fragment>
}

export default memo(AuthGateway)
