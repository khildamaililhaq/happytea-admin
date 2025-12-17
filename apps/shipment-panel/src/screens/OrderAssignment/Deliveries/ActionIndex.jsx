import { Stack, IconButton, Tooltip } from '@mui/material'
import React, { memo } from 'react'
import { SvgImage, IconButtonLink } from '@sanlog/components'
import { ReactComponent as EditIcon } from '@assets/edit_icon.svg'
import { useRouteMatch } from 'react-router-dom'
import { Moped, CheckCircle } from '@mui/icons-material'

const ActionCell = (...args) => {
  const [cellProps] = args
  const hide = cellProps?.row?.depth > 0
  const rowValues = cellProps?.cell?.row?.original
  const { url } = useRouteMatch()

  const sx = {
    svg: {
      color: (theme) => theme.palette.grey[800],
      width: 18,
      height: 18,
    },
  }

  return hide ? null : (
    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
      {rowValues?.start_time === null && (
        <React.Fragment>
          <Tooltip title="Start">
            <IconButton size="small" onClick={rowValues?.handleStart ?? (() => null)}>
              <SvgImage
                icon={CheckCircle}
                sx={{
                  color: 'green',
                  width: 18,
                  height: 18,
                }}
              />
            </IconButton>
          </Tooltip>
          <Tooltip title="Assignment">
            <IconButtonLink size="small" to={`${url}/${rowValues.id}/assignment`}>
              <SvgImage icon={Moped} sx={sx.svg} />
            </IconButtonLink>
          </Tooltip>
          <Tooltip title="Ubah">
            <IconButtonLink size="small" to={`${url}/${rowValues.id}`}>
              <SvgImage icon={EditIcon} sx={sx.svg} />
            </IconButtonLink>
          </Tooltip>
        </React.Fragment>
      )}
      {rowValues?.finish_time === null && rowValues?.start_time !== null && (
        <React.Fragment>
          <Tooltip title="Selesai Perbaikan">
            <IconButtonLink size="small" to={`${url}/${rowValues.id}/finish`}>
              <SvgImage
                icon={CheckCircle}
                sx={{
                  color: 'red',
                  width: 18,
                  height: 18,
                }}
              />
            </IconButtonLink>
          </Tooltip>
        </React.Fragment>
      )}
    </Stack>
  )
}

export default memo(ActionCell)
