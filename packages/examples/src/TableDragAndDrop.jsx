import { Fragment, useState } from 'react'
import { Table, TableBody, TableRow, TableCell } from '@mui/material'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { LocalShipping as LocalShippingIcon } from '@mui/icons-material'

const initial = Array.from({ length: 10 }, (v, k) => k).map((k) => {
  const custom = {
    id: `id-${k}`,
    content: `Quote ${k}`,
  }

  return custom
})

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list)
  const [removed] = result.splice(startIndex, 1)
  result.splice(endIndex, 0, removed)

  return result
}

function TableDragAndDrop() {
  //
  const [state, setState] = useState({ quotes: initial })

  function onDragEnd(result) {
    if (!result.destination) {
      return
    }

    if (result.destination.index === result.source.index) {
      return
    }

    const quotes = reorder(
      state.quotes,
      result.source.index,
      result.destination.index
    )

    setState({ quotes })
  }

  return (
    <Fragment>
      <Table>
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="x">
            {(provided) => (
              <TableBody ref={provided.innerRef} {...provided.droppableProps}>
                {state.quotes.map((i, index) => (
                  <Draggable draggableId={i.id} index={index} key={i.id}>
                    {(dProvided) => (
                      <TableRow
                        ref={dProvided.innerRef}
                        {...dProvided.draggableProps}
                        {...dProvided.dragHandleProps}
                      >
                        <TableCell>
                          <LocalShippingIcon />
                        </TableCell>
                      </TableRow>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </TableBody>
            )}
          </Droppable>
        </DragDropContext>
      </Table>
    </Fragment>
  )
}

export default TableDragAndDrop
