import { memo } from 'react'
import { useFormContext } from 'react-hook-form'

function Role() {
  const { register } = useFormContext()

  return <input type="hidden" name="user[role_id]" value="4" {...register('user[role_id]')} />
}

export default memo(Role)
