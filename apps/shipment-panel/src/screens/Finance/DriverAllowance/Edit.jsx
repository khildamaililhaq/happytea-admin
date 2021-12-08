/* eslint-disable max-len */
import React, { memo, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { driverAllowance as api } from '@api'
import useDriverAllowanceUpdateHandler from '@lib/useDriverAllowanceUpdateHandler'
import FormActionButton from '@components/FormActionButton'
import FormContainer from '@components/FormContainer'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './Fields'

function Edit() {
  const defaultValues = useDefaultValues()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useDriverAllowanceUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues })

  const { reset } = methods

  const { id } = useParams()

  const serializer = useCallback((values) => {
    const ptd_allowances = []
    const ptp_allowances = []

    values?.ptd_allowances?.map((item) =>
      ptd_allowances.push({
        id: item?.id,
        plant: item?.plant,
        destination: item?.destination,
        allowance: item?.allowance,
        _destroy: false,
      })
    )

    values?.ptp_allowances?.map((item) =>
      ptp_allowances.push({
        id: item?.id,
        plant_origin: item?.plant_origin,
        plant_destination: item?.plant_destination,
        allowance: item?.allowance,
        _destroy: false,
      })
    )

    const serialize = {
      truck_category: values.truck_category,
      ptd_allowances,
      ptp_allowances,
    }

    return serialize
  }, [])

  // prettier-ignore
  const RELATIONS = 'ptpAllowances.plantOrigin, ptpAllowances.plantDestination, ptdAllowances.plant, ptdAllowances.destination'

  const showFn = (_id) => async () =>
    (await api?.show?.(_id, { params: { includes: RELATIONS } }))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      reset(serializer(values))
    },
  })

  return (
    <FormContainer methods={methods} onSubmit={handleUpdate(id)} title={`Ubah ${config.title}`}>
      <Fields disabled={isLoadingUpdate} />
      <FormActionButton />
    </FormContainer>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
