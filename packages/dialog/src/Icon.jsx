import { Box } from '@mui/material'
import { Fragment } from 'react'
import clsx from 'clsx'
import useIconSX from './useIconSX'

function Icon(props) {
  const { animate = false, type = 'info' } = props
  const prefix = 'dia'
  const iconSX = useIconSX(prefix)
  return (
    <Box sx={iconSX}>
      <div
        className={clsx([
          `${prefix}_icon`,
          `${prefix}_${type ?? 'success'}`,
          animate && `${prefix}_animate`,
        ])}
      >
        {{
          success: (
            <Fragment>
              <div className={`${prefix}_success-circular-line-left`} />
              <span className={`${prefix}_success-line-tip`} />
              <span className={`${prefix}_success-line-long`} />
              <div className={`${prefix}_success-ring`} />
              <div className={`${prefix}_success-fix`} />
              <div className={`${prefix}_success-circular-line-right`} />
            </Fragment>
          ),
          error: (
            <span className={`${prefix}_x-mark`}>
              <span className={`${prefix}_x-mark-line-left`} />
              <span className={`${prefix}_x-mark-line-right`} />
            </span>
          ),
          warning: <div className={`${prefix}_icon-content`}>!</div>,
          question: <div className={`${prefix}_icon-content`}>?</div>,
          info: <div className={`${prefix}_icon-content`}>i</div>,
        }[type] ?? null}
      </div>
    </Box>
  )
}

export default Icon
