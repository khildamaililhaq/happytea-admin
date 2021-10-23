import Cookies from 'js-cookie'
import env from '@config/env'
import md5 from 'crypto-js/md5'

const secure = !env.IS_DEV && !window?.location?.host?.startsWith('localhost')

const refresh_token_name = md5('_refresh_token').toString()

export function setRefreshToken(refresh_token) {
  const expires = 3600 / 86400 // 1 Hour
  Cookies.set(refresh_token_name, refresh_token, {
    sameSite: 'Strict',
    expires,
    secure,
  })
}

export function getRefreshToken() {
  return Cookies.get(refresh_token_name, {})
}

export function removeRefreshToken() {
  Cookies.remove(refresh_token_name, {})
}
