import { Stack, IconButton, Tooltip } from '@mui/material'
import { memo, Fragment } from 'react'
import { SvgImage } from '@sanlog/components'
import { Check as CheckIcon, Close as CloseIcon } from '@mui/icons-material'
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
    <Fragment>
      <Stack direction="row" spacing={0.5} justifyContent="flex-end">
        {rowValues?._editing && (
          <Fragment>
            <Tooltip title="simpan">
              <IconButton size="large" onClick={rowValues?.handleSave?.(cellProps) ?? (() => null)}>
                <CheckIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="batal">
              <IconButton
                size="large"
                onClick={rowValues?.handleDiscard?.(cellProps) ?? (() => null)}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Fragment>
        )}
        {!rowValues?._editing && (
          <Fragment>
            <Tooltip title="ubah">
              <IconButton size="large" onClick={rowValues?.handleEdit?.(cellProps) ?? (() => null)}>
                <SvgImage icon={EditIcon} sx={sx.svg} />
              </IconButton>
            </Tooltip>
            <Tooltip title="hapus">
              <IconButton
                size="large"
                onClick={rowValues?.handleRemove?.(cellProps) ?? (() => null)}
              >
                <SvgImage
                  icon={TrashIcon}
                  sx={{ ...sx.svg, ...(rowValues?._destroy ? { color: 'red' } : {}) }}
                />
              </IconButton>
            </Tooltip>
          </Fragment>
        )}
      </Stack>
    </Fragment>
  )
}

export default memo(ActionCell)
