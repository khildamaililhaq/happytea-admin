import { Fragment, useState } from 'react'
import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material'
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

function ListDragAndDrop() {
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
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="x">
          {(provided) => (
            <List ref={provided.innerRef} {...provided.droppableProps}>
              {state.quotes.map((i, index) => (
                <Draggable draggableId={i.id} index={index} key={i.id}>
                  {(dProvided) => (
                    <ListItem
                      ref={dProvided.innerRef}
                      {...dProvided.draggableProps}
                      {...dProvided.dragHandleProps}
                    >
                      <ListItemIcon>
                        <LocalShippingIcon />
                      </ListItemIcon>
                      <ListItemText
                        primary={`primary ${i.id}`}
                        secondary={`secondary ${i.id}`}
                      />
                    </ListItem>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </List>
          )}
        </Droppable>
      </DragDropContext>
    </Fragment>
  )
}

export default ListDragAndDrop
