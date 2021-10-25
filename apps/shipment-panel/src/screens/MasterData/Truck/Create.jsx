//
import { memo, Fragment } from 'react'
import { useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { truck as api, toFormData } from '@api'
import Form from '@components/Form'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
//
import config from './config'
import Fields from './Fields'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'

function Create() {
  const form_title = `Tambah Data ${config.title}`
  //
  const createFn = async (values) => api?.create?.(toFormData(values))

  const mutation = useMutation(createFn)

  const { mutate, isSuccess, data } = mutation

  const id = data?.data?.id

  useAfterSuccesCreate(isSuccess, id)

  const defaultValues = useDefaultValues()
  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })

  return (
    <Fragment>
      <Form title={form_title} onSubmit={mutate} {...methods}>
        <Fields />
      </Form>
    </Fragment>
  )
}

const MemoizedCreate = memo(Create)

MemoizedCreate.displayName = `${config.name}_CREATE`

export default memo(MemoizedCreate)
