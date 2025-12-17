import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      order_date: new Date(),
      customer_id: '',
      customer_name: '',
      destination_id: '',
      global_qty: 0,
      destination_name: '',
      order_type: 'REG',
      details: [
        {
          id: '',
          plant: '',
          destination: '',
          estimation_qty: 0,
          note: '',
          _destroy: false,
        },
        {
          id: '',
          plant: '',
          destination: '',
          estimation_qty: 0,
          note: '',
          _destroy: false,
        },
        {
          id: '',
          plant: '',
          destination: '',
          estimation_qty: 0,
          note: '',
          _destroy: false,
        },
        {
          id: '',
          plant: '',
          destination: '',
          estimation_qty: 0,
          note: '',
          _destroy: false,
        },
        {
          id: '',
          plant: '',
          destination: '',
          estimation_qty: 0,
          note: '',
          _destroy: false,
        },
        {
          id: '',
          plant: '',
          destination: '',
          estimation_qty: 0,
          note: '',
          _destroy: false,
        },
      ],
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
