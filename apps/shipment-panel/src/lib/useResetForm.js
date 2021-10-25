import useDeepCompareEffect from 'use-deep-compare-effect'

function useResetForm(_data, defaultValues, isSuccess, reset) {
  useDeepCompareEffect(() => {
    if (isSuccess) {
      let data = defaultValues
      data = Object.entries(data)
      data = data?.map(([key, value]) => [key, _data?.[key] ?? value])
      data = Object.fromEntries(data)
      reset(data)
    }
  }, [_data, defaultValues, isSuccess, reset])
}

export default useResetForm
