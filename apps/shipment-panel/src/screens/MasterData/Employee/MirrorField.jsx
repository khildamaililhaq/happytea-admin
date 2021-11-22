import { memo, useEffect } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

function Mirror(props) {
  const { name, mirror } = props
  const { control, register, setValue } = useFormContext()
  const { ref, ...field } = register(name)
  const value = useWatch({ name: mirror, control })

  useEffect(() => {
    setValue(name, value)
  }, [name, setValue, value])

  return <input ref={ref} type="hidden" {...field} value={value} />
}

const MemoizedMirror = memo(Mirror)

MemoizedMirror.displayName = 'Mirror'

export default MemoizedMirror
