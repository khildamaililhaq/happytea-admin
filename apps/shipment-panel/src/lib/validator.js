/* eslint-disable no-unused-vars */
import * as yup from 'yup'
import AdapterDayjs from '@mui/lab/AdapterDayjs'

export const regex = {
  date: /([12]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]))/,
  email: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
}

const dayjs = new AdapterDayjs({ locale: 'id' })

export const birth_date = yup
  .string()
  .test('birth_date', 'Pilih Tanggal', (_value, _context) => {
    let valid = true
    if (_value === null) valid = false
    else if (_value === '') valid = false
    else if (!(_value?.match?.(regex.date) ?? false)) {
      valid = false
    } else if (!dayjs.isValid(_value)) {
      valid = false
    }
    return valid
  })
  .nullable()

export const join_date = yup
  .string()
  .test('birth_date', 'Pilih Tanggal', (_value, _context) => {
    let valid = true
    if (_value === null) valid = false
    else if (_value === '') valid = false
    else if (!(_value?.match?.(regex.date) ?? false)) {
      valid = false
    } else if (!dayjs.isValid(_value)) {
      valid = false
    }
    return valid
  })
  .nullable()

export const phone_number = yup
  .string()
  .test('phone_number', 'Antara 10 - 15 Angka', (_value) => {
    let valid = true
    valid = (_value?.length ?? 0) > 9 && (_value?.length ?? 0) < 16
    return valid
  })
  .nullable()

export const email = yup
  .string()
  .test('email', 'email salah', (_value) => {
    let valid = true
    valid = _value?.match?.(regex.email) ?? false
    return valid
  })
  .nullable()

export const identity_number = yup
  .string()
  .test('identity_number', '16 Angka', (_value) => (_value?.length ?? 0) === 16)
  .nullable()

export const driver_licencse_number = yup
  .string()
  .test('identity_number', '10 Angka', (_value) => (_value?.length ?? 0) === 10)
  .nullable()

export const password = yup
  .string()
  .test(
    'password',
    '6 - 8 Karakter',
    (_value) => (_value?.length ?? 0) > 6 && (_value?.length ?? 0) < 9
  )
  .nullable()

export const image = yup
  .mixed()
  .test('image', 'Masukan Gambar Dengan Type .JPG, .PNG, atau .GIF', (_value) => {
    const allowed_types = ['image/png', 'image/jpg', 'image/jpeg', 'image/gif']
    const _type = _value?.type
    return !_value ? true : allowed_types.includes(_type)
  })
  .test('image', 'Ukuran Terlalu Besar', (_value) => {
    let _size = 0
    if (_value?.size) {
      _size = _value?.size
      _size /= 1024
      _size /= 1024
      _size = Math.round(_size * 100) / 100
    }
    return !_value ? true : _size < 3
  })
  .nullable()
