import { Stack, IconButton, Tooltip } from '@mui/material'
import { memo } from 'react'
import { SvgImage, IconButtonLink } from '@sanlog/components'
import { ReactComponent as EditIcon } from '@assets/edit_icon.svg'
import { ReactComponent as TrashIcon } from '@assets/trash_icon.svg'

const ActionCell = (...args) => {
  const [cellProps] = args
  const rowValues = cellProps?.cell?.row?.original

  const sx = {
    svg: {
      color: (theme) => theme.palette.grey[800],
      width: 18,
      height: 18,
    },
  }

  return (
    (rowValues?.handleEdit || rowValues?.handleDestroy) && (
      <Stack direction="row" spacing={0.5} justifyContent="flex-end">
        {rowValues?.handleEdit && (
          <Tooltip title="Ubah">
            <IconButtonLink size="small" onClick={rowValues?.handleEdit ?? (() => null)}>
              <SvgImage icon={EditIcon} sx={sx.svg} />
            </IconButtonLink>
          </Tooltip>
        )}
        {rowValues?.handleDestroy && (
          <Tooltip title="Hapus">
            <IconButton size="small" onClick={rowValues?.handleDestroy ?? (() => null)}>
              <SvgImage icon={TrashIcon} sx={sx.svg} />
            </IconButton>
          </Tooltip>
        )}
      </Stack>
    )
  )
}

export default memo(ActionCell)
