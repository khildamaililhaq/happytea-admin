import { Stack, IconButton, Tooltip } from '@mui/material'
import { memo } from 'react'
import { SvgImage, IconButtonLink } from '@sanlog/components'
import { ReactComponent as EditIcon } from '@assets/edit_icon.svg'
import { ReactComponent as TrashIcon } from '@assets/trash_icon.svg'
import { useRouteMatch } from 'react-router-dom'

const ActionCell = (...args) => {
  const [cellProps] = args
  const hide = cellProps?.row?.depth > 0
  const rowValues = cellProps?.cell?.row?.original
  const { path } = useRouteMatch()

  const sx = {
    svg: {
      color: (theme) => theme.palette.grey[800],
      width: 18,
      height: 18,
    },
  }

  return hide ? null : (
    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
      <Tooltip title="Ubah">
        <IconButtonLink size="small" to={`${path}/${rowValues.id}`}>
          <SvgImage icon={EditIcon} sx={sx.svg} />
        </IconButtonLink>
      </Tooltip>
      {rowValues?.handleDestroy && !rowValues?.is_published && (
        <Tooltip title="Hapus">
          <IconButton size="small" onClick={rowValues?.handleDestroy ?? (() => null)}>
            <SvgImage icon={TrashIcon} sx={sx.svg} />
          </IconButton>
        </Tooltip>
      )}
    </Stack>
  )
}

export default memo(ActionCell)
