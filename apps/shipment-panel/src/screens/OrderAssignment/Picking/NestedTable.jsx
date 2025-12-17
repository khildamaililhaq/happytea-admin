import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import { createElement, memo, useContext, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import context from './context'
import sx from './sx'

const Row = ({ field, nestedFieldName, index, handleRemove, columns }) => {
  const { register } = useFormContext()
  // eslint-disable-next-line no-unused-vars
  const { isAdd } = useContext(context)
  const [edit, setEdit] = useState(isAdd)
  const [hidden, setHidden] = useState(false)

  return (
    <TableRow key={field.key} style={{ display: hidden ? 'none' : '' }}>
      {columns.map((col) => (
        <TableCell sx={sx.cell} key={col.name}>
          {createElement(col.Cell, {
            name: `${nestedFieldName}.${index}.${col.accessor || 'action'}`,
            defaultValue: field?.[col.accessor],
            setHidden,
            columns,
            nestedFieldName,
            field,
            index,
            handleRemove,
            edit,
            setEdit,
            ...col,
          })}
        </TableCell>
      ))}
      <input
        type="text"
        name={`${nestedFieldName}.${index}.id`}
        {...register(`${nestedFieldName}.${index}.id`)}
        hidden
      />
      <input
        type="text"
        name={`${nestedFieldName}.${index}._destroy`}
        {...register(`${nestedFieldName}.${index}._destroy`)}
        defaultValue="false"
        hidden
      />
    </TableRow>
  )
}

const NestedTable = ({ columns, fields, handleRemove, nestedFieldName }) => {
  return (
    <TableContainer sx={sx.tableContainer}>
      <Table sx={sx.table}>
        <TableHead sx={sx.tableHead}>
          <TableRow>
            {columns.map((item) => (
              <TableCell sx={sx.cell} key={item.accessor}>
                {item.Header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {fields.map((field, index) => (
            <Row
              key={field.key}
              field={field}
              nestedFieldName={nestedFieldName}
              index={index}
              handleRemove={handleRemove}
              columns={columns}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default memo(NestedTable)
