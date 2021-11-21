import { useState, memo, Fragment, forwardRef, useMemo } from 'react'
import { FilterList as FilterListIcon, Close as CloseIcon } from '@mui/icons-material'
import {
  IconButton,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  Button,
  Stack,
  Typography,
  Paper,
  TextField as MuiTextField,
} from '@mui/material'
import { useForm, FormProvider, useFormContext, useWatch } from 'react-hook-form'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'qs'

function useFilterQuery() {
  const { search } = useLocation()
  const { parse } = qs
  return useMemo(
    () => () => {
      const parsed = parse(search, { ignoreQueryPrefix: true })
      let filter = parsed?.filter ?? {} // eslint-disable-line
      return filter
    },
    [parse, search]
  )
}

function useFilterExtraParams() {
  const filterQuery = useFilterQuery()
  return useMemo(
    () => () => {
      const q = filterQuery()
      const filters = Object.entries(q)?.map(([key, value]) => ({ key, value }))
      return filters?.length > 0 ? { filters } : {}
    },
    [filterQuery]
  )
}

function useFilterHandler() {
  const { push } = useHistory()
  const { search } = useLocation()
  const { parse } = qs
  return useMemo(
    () => (data) => {
      const parsed = parse(search, { ignoreQueryPrefix: true })
      let filter = parsed?.filter ?? []
      filter = filter?.map?.(({ key, value }) => [key, value]) ?? []
      filter = Object.fromEntries(filter)
      // merge filter with new data
      filter = { ...filter, ...data }
      // remove empty
      filter = Object.fromEntries(
        Object.entries(filter)?.filter?.(([, value]) => value?.length > 0)
      )
      // to string
      filter = qs.stringify({ filter }, { arrayFormat: 'indices', encodeValuesOnly: true })
      push(`?${filter}`)
    },
    [parse, push, search]
  )
}

function useClearHandler() {
  const { push } = useHistory()
  const { search } = useLocation()
  const { parse } = qs
  return useMemo(
    () => () => {
      let parsed = parse(search, { ignoreQueryPrefix: true })
      parsed.filter = undefined
      parsed = qs.stringify({ ...parsed }, { arrayFormat: 'indices', encodeValuesOnly: true })
      push(`?${parsed}`)
    },
    [push, search, parse]
  )
}

function TextField(props) {
  const { label, name, sx, disabled, ...restProps } = props
  const { control, register } = useFormContext()
  const { ref, ...field } = register(name)
  const value = useWatch({ name, control, disabled })
  const textFieldProps = {
    ...restProps,
  }
  return (
    <MuiTextField
      fullWidth
      sx={{ ...sx }}
      size="small"
      {...textFieldProps}
      disabled={disabled}
      InputProps={{
        ...textFieldProps?.InputProps,
        inputProps: {
          ...textFieldProps?.inputProps,
          autoComplete: 'off',
          spellCheck: 'false',
        },
      }}
      label={label}
      value={value}
      inputRef={ref}
      {...field}
    />
  )
}

const FormPaper = forwardRef((props, ref) => {
  const { children, methods, onSubmit, ...rest } = props
  const { handleSubmit } = methods
  return (
    <FormProvider {...methods}>
      <Paper ref={ref} component="form" onSubmit={handleSubmit(onSubmit)} {...rest}>
        {children}
      </Paper>
    </FormProvider>
  )
})

const sx = {
  paperProps: { borderRadius: 2 },
  dialogTitle: { display: 'flex', flexDirection: 'row', p: 3 },
  title: { flex: 1 },
  dialogActions: { justifyContent: 'flex-end', p: 3 },
  closeButton: { justifySelf: 'flex-end' },
  dialogContent: { py: 2, px: 1 },
}

function FilterButton(props) {
  const filterQuery = useFilterQuery()
  const {
    title = 'Filter',
    children,
    onClear = () => null,
    onFilter = () => null,
    maxWidth = 'sm',
    emptyValues = {},
    queryValues = {},
  } = props
  const [filter_open, set_filter_open] = useState(false)
  const methods = useForm({ defaultValues: { ...emptyValues, queryValues } })
  const { reset } = methods // eslint-disable-line
  //
  const openFilter = () => set_filter_open(true)
  //
  const closeFilter = () => set_filter_open(false)

  const paperFormProps = {
    sx: sx.paperProps,
    component: FormPaper,
    methods,
    onSubmit: onFilter,
  }

  const handleEntered = () => {
    reset(filterQuery())
  }

  const handleExit = () => {}

  const handleClear = () => {
    onClear()
    reset(emptyValues)
  }

  return (
    <Fragment>
      <Dialog
        open={filter_open}
        onClose={closeFilter}
        maxWidth={maxWidth}
        fullWidth
        PaperProps={paperFormProps}
        TransitionProps={{ onEntered: handleEntered, onExit: handleExit }}
        keepMounted={false}
      >
        <DialogTitle sx={sx.dialogTitle}>
          <Typography variant="h5" component="span" sx={sx.title}>
            {title}
          </Typography>
          <IconButton onClick={closeFilter} size="small" sx={sx.closeButton}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={sx.dialogContent}>{children}</DialogContent>
        <DialogActions sx={sx.dialogActions} component={Stack}>
          <Button onClick={handleClear}>Clear</Button>
          <Button variant="contained" disableElevation color="greyish" type="submit">
            Filter
          </Button>
        </DialogActions>
      </Dialog>
      <IconButton onClick={openFilter}>
        <FilterListIcon />
      </IconButton>
    </Fragment>
  )
}

export { TextField, useFilterHandler, useClearHandler, useFilterQuery, useFilterExtraParams }

export default memo(FilterButton)
