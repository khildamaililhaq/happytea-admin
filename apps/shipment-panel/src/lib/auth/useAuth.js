/* eslint-disable no-unused-vars */
import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import localforage from 'localforage'
import Cookies from 'js-cookie'
import { auth as api } from '@api'
import env from '@config/env'
import path from '@config/path'
import { useLocation } from 'react-router-dom'
// import jwtDecode from 'jwt-decode'
import { logInAction, logOutAction, bootAction } from './authSlice'

export default function useAuth() {
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const isLoggedIn = useSelector(({ auth }) => auth.isLoggedIn)
  const hydrated = useSelector(({ auth }) => auth.hydrated)
  const boot = useSelector(({ auth }) => auth.boot)
  const userData = useSelector(({ auth }) => auth.user)

  const accessToken = useSelector(({ auth }) => auth.user?.auth?.access_token || null)

  const logIn = useMemo(() => {
    return async (params) => {
      let message = null
      try {
        const { status, data } = await api.login(params)
        if (status === 200) {
          // console.log(jwtDecode(data?.access_token)) // eslint-disable-line
          Cookies.set('refresh_token', data?.refresh_token, {
            sameSite: 'Strict',
            path: path?.securedRoot,
            expires: data?.expires_in,
            secure: !env.IS_DEV,
          })
          dispatch(logInAction({}))
        }
      } catch (error) {
        message = error?.response?.data?.message
      }
      return message
    }
  }, [dispatch])

  const allow = useMemo(() => {
    return () => dispatch(bootAction())
  }, [dispatch])

  useEffect(() => {
    if (!boot) {
      if (pathname.startsWith(path.securedRoot)) {
        // refresh()
      } else {
        allow()
      }
    }
  }, [
    // refresh,
    boot,
    pathname,
    allow,
  ])

  const logOut = useMemo(() => {
    return async () => {
      await localforage.clear()
      Cookies.remove('refresh_token', {
        sameSite: 'Strict',
        path: path?.securedRoot,
        secure: !env.IS_DEV,
      })
      dispatch(logOutAction())
    }
  }, [dispatch])

  return {
    logIn,
    logOut,
    isLoggedIn,
    accessToken,
    hydrated,
    boot,
    userData,
    // refresh,
  }
}
