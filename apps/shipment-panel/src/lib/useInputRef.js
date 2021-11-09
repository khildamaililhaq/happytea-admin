import { useMemo, useRef } from 'react'

function useInputRef(args = {}) {
  const inputRef = useRef()
  const { ref } = args
  const inputRefCallback = useMemo(
    () => (e) => {
      ref(e)
      inputRef.current = e
    },
    [ref]
  )
  return [inputRef, inputRefCallback]
}

export default useInputRef
