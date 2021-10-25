import { useMemo } from 'react'
import { useQueryString } from '@sanlog/hooks'

function useDefaultValues() {
  const { lastPathName } = useQueryString()

  return useMemo(() => {
    const values = {
      name: '',
      guard_name: '',
    }
    if (lastPathName !== 'create') values.id = ''
  }, [lastPathName])
}

export default useDefaultValues
