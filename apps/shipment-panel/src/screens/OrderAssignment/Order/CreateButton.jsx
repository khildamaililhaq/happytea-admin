import { memo } from 'react'
import { SvgImage, ButtonLink } from '@sanlog/components'
// import { ReactComponent as AddIcon } from '@assets/add_icon.svg'
import AddIcon from '@mui/icons-material/Add'
import { useParams } from 'react-router-dom'

function CreateButton(props) {
  const { label } = props
  const { id } = useParams()

  return (
    <ButtonLink
      disableElevation
      color="secondary"
      variant="contained"
      startIcon={<SvgImage icon={AddIcon} sx={{ color: '#ffffff', width: 24, height: 24 }} />}
      to={`/app/order-assignment/order/${id}/create`}
      sx={{
        borderRadius: (theme) => theme.spacing(1),
        border: '1px solid rgba(33, 150, 246, 0.175)',
        fontWeight: 'bold',
      }}
      {...props}
    >
      {label}
    </ButtonLink>
  )
}

export default memo(CreateButton)
