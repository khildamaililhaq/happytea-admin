import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      bottom_deck_length: '',
      bottom_deck_width: '',
      capacity: '',
      category: '',
      default_driver_id: '',
      destination_id: '',
      engine_number: '',
      frame_number: '',
      gps_imei: '',
      gps_phone_number: '',
      gps_provider: 1,
      gps_sub_end: '',
      gps_sub_start: '',
      height: '',
      is_active: false,
      id_truck: '',
      kir_exp_date: '',
      kir_image: '',
      vehicle_registration_image: '',
      // lat: '',
      // long: '',
      name: '',
      registration_location: '',
      top_deck_length: '',
      top_deck_width: '',
      vin_exp_date: '',
      vin: '',
      years: '',
      code: '',
      srut: '',
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
