import { memo } from 'react'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { setting as api } from '@api'
import FormContainer from '@components/FormContainer'
import useMapToDefault from '@lib/useMapToDefault'
import FormActionButton from '@components/FormActionButton'
import useUpdateHandler from './useUpdateHandler'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function Edit() {
  //

  const defaultValues = useDefaultValues()

  const mapToDefault = useMapToDefault(defaultValues)

  const resolver = useResolver()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.create,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues, resolver })

  const { reset } = methods

  useQuery([config.name, 'index'], api.index, {
    onSuccess: ({ data }) => reset(mapToDefault(data)),
  })

  return (
    <FormContainer methods={methods} onSubmit={handleUpdate()} title={`Ubah ${config.title}`}>
      <Fields disabled={isLoadingUpdate} />
      <FormActionButton />
    </FormContainer>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
