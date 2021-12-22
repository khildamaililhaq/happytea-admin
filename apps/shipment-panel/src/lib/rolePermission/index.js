/* eslint-disable react/jsx-filename-extension */

import { useCallback, createContext, memo, useEffect } from 'react'
import permissions from '@config/permissions'
import actions from '@config/actions'
import localforage from 'localforage'
import roleJson from './role.json'

const rolePermissionContext = createContext()

const { Provider } = rolePermissionContext

const reduceCallback = (prev, [label, key], index_reduce) => {
  const next = actions.map(([action_key, action_label], index_map) => ({
    id: index_reduce * actions.length + (index_map + 1),
    name: `${key}.${action_key}`,
    title: `${action_label} ${label}`,
  }))
  return prev.concat(next)
}

function _TemporaryRolePermissionProvider(props) {
  const { children } = props
  useEffect(() => {
    //
    ;(async () => {
      try {
        const rolePermission = await localforage.getItem('rolePermission')
        if (!rolePermission) {
          const data = roleJson
          data.data[0].permissions = permissions.reduce(reduceCallback, [])
          data.data[3].permissions = permissions.reduce(reduceCallback, [])
          await localforage.setItem('rolePermission', roleJson)
        }
      } catch (e) {
        //
      }
    })()
  }, [])
  return <Provider>{children}</Provider>
}

const TemporaryRolePermissionProvider = memo(_TemporaryRolePermissionProvider)

async function temporaryInterceptor(value) {
  const { url, method } = value.config
  if (method === 'get' && url.startsWith('/masters/roles')) {
    const roleData = await localforage.getItem('rolePermission')
    if (url !== '/masters/roles') {
      const url_array = url.split('/')
      const role_id = url_array[url_array.length - 1]
      const values = {
        ...value,
        data: roleData.data.find((role) => `${role.id}` === `${role_id}`),
      }
      return values
    }
    return {
      ...value,
      // data: roleData,
    }
  }

  if (method === 'get' && url.startsWith('/masters/permissions')) {
    const values = {
      ...value,
      data: {
        data: permissions.reduce(reduceCallback, []),
      },
    }
    return values
  }
  if (url.startsWith('/masters/roles')) {
    //
  }
  return value
}

const useTemporaryHandler = () => {
  return useCallback(async (id, data) => {
    try {
      const roleData = await localforage.getItem('rolePermission')
      const index = roleData.data.findIndex((role) => `${role.id}` === `${id}`)
      if (index !== -1) {
        roleData.data[index] = data
        await localforage.setItem('rolePermission', roleData)
      }
    } catch (e) {
      //
    }
  }, [])
}

export { temporaryInterceptor, useTemporaryHandler, TemporaryRolePermissionProvider }
