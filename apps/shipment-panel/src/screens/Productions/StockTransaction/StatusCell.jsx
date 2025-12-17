import { CircularProgress } from '@mui/material'
import { useQuery } from 'react-query'
import { transactions as api } from '@api/'
import { useEffect, useState } from 'react'
import StyledSwitch from '@components/StyledSwitch'
import useResetQuery from '@lib/useResetQuery'
import config from './config'

const StatusCell = (...args) => {
  const [cellProps] = args
  const original = cellProps?.cell?.row?.original
  const [active, setActive] = useState(false)
  const [isChange, setIsChange] = useState(false)
  const query = useQuery(
    ['update-status-transaction', original.id],
    () => api.publish(original.id),
    {
      enabled: isChange,
    }
  )

  useResetQuery(active, [config.name, 'list'])

  const onChange = () => {
    setIsChange(true)
    setActive(!active)
  }

  useEffect(() => {
    if (query.isFetching) {
      setIsChange(false)
    }
  }, [query.isFetching])

  useEffect(() => {
    setActive(original.is_published)
  }, [original.is_published])

  return query.isLoading ? (
    <CircularProgress size={24} />
  ) : (
    <StyledSwitch checked={active} onChange={onChange} disabled={query.isLoading} />
  )
}

export default StatusCell
