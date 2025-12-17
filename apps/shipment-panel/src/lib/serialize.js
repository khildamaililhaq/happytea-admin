import {
  isDate,
  isObject,
  isArray,
  isBoolean,
  isNumber,
  isString,
  isFunction,
  isUndefined,
  isNull,
} from 'lodash'

const isBlob = (value) =>
  value && isNumber(value.size) && isString(value.type) && isFunction(value.slice)

const isFile = (value) =>
  isBlob(value) &&
  isString(value.name) &&
  (isObject(value.lastModifiedDate) || isNumber(value.lastModified))

const defaultOptions = {
  nullsAsUndefineds: false,
  booleansAsIntegers: false,
  noFileListBrackets: false,
  allowEmptyArrays: false,
  indices: true,
}

const serialize = (obj, options = {}, formData = new FormData(), key) => {
  const _options = {
    ...defaultOptions,
    ...options,
  }
  //
  if (isUndefined(obj)) {
    if (key === 'default_driver_id') {
      return formData.append(key, '')
    }
    return formData
  }
  if (isNull(obj)) {
    if (!_options?.nullsAsUndefineds) formData.append(key, '')
  } else if (isBoolean(obj)) {
    if (_options?.booleansAsIntegers) formData.append(key, obj ? 1 : 0)
    else formData.append(key, obj)
  } else if (isArray(obj)) {
    if (obj.length) {
      obj.forEach((value, index) => {
        let _key = `${key}[${_options?.indices ? index : ''}]`
        if (_options?.noFileListBrackets && isFile(value)) {
          _key = key
        }
        serialize(value, _options, formData, _key)
      })
    } else if (_options?.allowEmptyArrays) formData.append(`${key}[]`, '')
  } else if (isDate(obj)) {
    formData.append(key, obj.toISOString())
  } else if (isObject(obj) && !isFile(obj) && !isBlob(obj)) {
    Object.keys(obj).forEach((_prop) => {
      let prop = _prop
      const value = obj[prop]

      if (isArray(value)) {
        while (prop.length > 2 && prop.lastIndexOf('[]') === prop.length - 2) {
          prop = prop.substring(0, prop.length - 2)
        }
      }

      const _key = key ? `${key}[${prop}]` : prop

      serialize(value, _options, formData, _key)
    })
  } else {
    formData.append(key, obj)
  }

  return formData
}

export default serialize
