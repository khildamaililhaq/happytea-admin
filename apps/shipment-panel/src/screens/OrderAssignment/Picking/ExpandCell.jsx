import { IconButton } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

function ExpandCell({ row }) {
  return row.canExpand ? (
    <IconButton aria-label="expand row" size="small" {...row.getToggleRowExpandedProps()}>
      {row.isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
    </IconButton>
  ) : null
}

export default ExpandCell
