/* eslint-disable no-unused-vars */
import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import * as cookies from '@lib/cookies'
import { auth as api } from '@api/index'
import path from '@config/path'
import localforage from 'localforage'
import { useLocation, useHistory } from 'react-router-dom'
import { logInAction, logOutAction, bootAction } from './authSlice'

export default function useAuth() {
  const { push } = useHistory()
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const isLoggedIn = useSelector(({ auth }) => auth?.isLoggedIn ?? false)
  const hydrated = useSelector(({ auth }) => auth?.hydrated ?? false)
  const boot = useSelector(({ auth }) => auth?.boot ?? false)
  const userData = useSelector(({ auth }) => auth?.user ?? false)

  const accessToken = useSelector(({ auth }) => auth.user?.access_token ?? null)

  const logIn = useMemo(() => {
    return async (data) => {
      cookies.setRefreshToken(data?.refresh_token, data?.expires_in)
      dispatch(logInAction(data))
    }
  }, [dispatch])

  const refresh = useMemo(() => {
    return async () => {
      try {
        const refresh_token = cookies.getRefreshToken()
        if (refresh_token) {
          const { status, data } = await api.refresh({ refresh_token })
          if (status === 200) {
            cookies.setRefreshToken(data?.refresh_token, data?.expires_in)
            dispatch(logInAction(data))
          } else throw new Error('Invalid Response')
        } else {
          throw new Error('No Refresh Token')
        }
      } catch (e) {
        //
        dispatch(logOutAction())
        // push(path.login)
      } finally {
        dispatch(bootAction())
      }
    }
  }, [dispatch])

  const allow = useMemo(() => {
    return () => dispatch(bootAction())
  }, [dispatch])

  useEffect(() => {
    if (!boot) {
      if (pathname.startsWith(path.securedRoot)) {
        refresh()
      } else {
        allow()
      }
    }
  }, [refresh, boot, pathname, allow])

  const logOut = useMemo(() => {
    return async () => {
      await localforage.clear()
      cookies.removeRefreshToken()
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
    refresh,
  }
}
