/* eslint-disable import/prefer-default-export */

const DIRECTION = {
  right: 'left',
  left: 'right',
  bottom: 'up',
  top: 'down',
}

export const getTransitionDirection = (anchorOrigin) => {
  if (anchorOrigin.horizontal !== 'center') {
    return DIRECTION[anchorOrigin.horizontal]
  }
  return DIRECTION[anchorOrigin.vertical]
}
