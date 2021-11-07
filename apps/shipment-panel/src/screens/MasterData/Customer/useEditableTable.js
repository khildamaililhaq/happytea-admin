import { useMemo, useReducer, useEffect } from 'react'
import { useWatch, useFormContext } from 'react-hook-form'
import produce from 'immer'
import ActionCell from './ActionCell'
import FieldCell from './FieldCell'
//

const initialState = {
  previous: null,
  initialized: false,
  rows: [],
  values: [],
}

const emptyRow = {
  id: '',
  name: '',
  email: '',
  phone_number: '',
  password: '',
  _new: false,
  _editing: false,
  _destroy: false,
  _form: {},
}

function reducer(state, action) {
  const { type, payload } = action
  switch (type) {
    //
    case 'init':
      return produce(state, (draft) => {
        draft.rows = payload.map((row) => ({ ...emptyRow, ...row }))
        draft.values = payload
        draft.initialized = true
      })
    case 'editRow':
      return produce(state, (draft) => {
        const entries = Object.entries(state.rows[payload]).filter(
          ([key]) => !`${key}`.startsWith('_')
        )
        draft.rows[payload]._form = Object.fromEntries(entries)
        draft.rows[payload]._editing = true
      })
    //
    case 'newRow':
      return produce(state, (draft) => {
        draft.previous = state
        draft.rows.push({ ...emptyRow, _editing: true, _new: true })
        draft._editing = state.rows.length
      })
    //
    case 'saveRow': {
      return produce(state, (draft) => {
        const formObject = state.rows[payload]._form
        draft.values[payload] = formObject
        Object.keys(formObject)
          .concat(['id'])
          .forEach((key) => {
            draft.rows[payload][key] = formObject?.[key] ?? null
          })
        draft.rows[payload]._form = {}
        draft.rows[payload]._new = false
        draft.rows[payload]._editing = false
      })
    }
    //
    case 'changeRow':
      return produce(state, (draft) => {
        const { column, value, index } = payload
        draft.rows[index]._form[column] = value
      })
    //
    case 'discardRow':
      return produce(state, (draft) => {
        if (draft.rows[payload]._new) {
          delete draft.rows[payload]
        } else {
          draft.rows[payload]._form = {}
          draft.rows[payload]._editing = false
        }
      })
    //
    case 'toggleDestroy':
      return produce(state, (draft) => {
        const current = state?.rows?.[payload]?._destroy ?? false
        draft.rows[payload]._destroy = !current
        if (current) delete draft.values[payload]._destroy
        else draft.values[payload]._destroy = true
      })
    //
    case 'markDestroy':
      return produce(state, (draft) => {
        draft.rows[payload]._destroy = true
      })
    //
    case 'unmarkDestroy':
      return produce(state, (draft) => {
        draft.rows[payload]._destroy = false
      })
    //
    default:
      throw new Error()
  }
}

function useEditableTable() {
  const { control, setValue } = useFormContext()

  const users = useWatch({ name: 'users', control, defaultValue: null })

  const [{ rows, initialized, values }, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    let active = true
    if (!initialized && Array.isArray(users) && active) dispatch({ type: 'init', payload: users })
    return () => {
      active = false
    }
  }, [initialized, users, dispatch])

  useEffect(() => {
    if (initialized) {
      setValue('users', values)
    }
  }, [initialized, setValue, values])

  const columns = useMemo(() => {
    return [
      { Header: 'Nama', accessor: 'name', Cell: FieldCell },
      { Header: 'Email', accessor: 'email', Cell: FieldCell },
      { Header: 'HP', accessor: 'phone_number', Cell: FieldCell },
      { Header: 'Password', accessor: 'password', Cell: FieldCell },
      { id: '_', Header: '', Cell: ActionCell },
    ]
  }, [])

  const handleEdit = useMemo(
    () => (cellProps) => () => dispatch({ type: 'editRow', payload: cellProps?.row?.index }),
    [dispatch]
  )

  const handleSave = useMemo(
    () => (cellProps) => () => dispatch({ type: 'saveRow', payload: cellProps?.row?.index }),
    [dispatch]
  )

  const handleRemove = useMemo(
    () => (cellProps) => () => dispatch({ type: 'toggleDestroy', payload: cellProps?.row?.index }),
    [dispatch]
  )

  const handleDiscard = useMemo(
    () => (cellProps) => () => dispatch({ type: 'discardRow', payload: cellProps?.row?.index }),
    [dispatch]
  )

  const handleChange = useMemo(
    () => (cellProps) => (event) => {
      const column = cellProps?.column?.id
      const value = event?.target?.value
      const index = cellProps?.row?.index
      dispatch({ type: 'changeRow', payload: { index, column, value } })
    },
    []
  )

  const data = useMemo(
    () =>
      rows.map((row) => ({
        ...row,
        handleEdit,
        handleSave,
        handleRemove,
        handleDiscard,
        handleChange,
      })),
    [handleEdit, handleSave, handleRemove, handleDiscard, handleChange, rows]
  )

  const addNewRow = useMemo(() => () => dispatch({ type: 'newRow' }), [dispatch])

  return {
    columns,
    data,
    addNewRow,
  }
}

export default useEditableTable
