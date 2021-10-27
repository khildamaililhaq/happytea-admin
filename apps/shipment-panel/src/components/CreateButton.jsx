import { memo } from 'react'
import { SvgImage, ButtonLink } from '@sanlog/components'
// import { ReactComponent as AddIcon } from '@assets/add_icon.svg'
import AddIcon from '@mui/icons-material/Add'
import { useRouteMatch } from 'react-router-dom'

function CreateButton(props) {
  const { label } = props
  const { path } = useRouteMatch()

  return (
    <ButtonLink
      disableElevation
      color="primary"
      variant="contained"
      startIcon={
        <SvgImage icon={AddIcon} sx={{ color: 'rgba(33, 150, 246, 1)', width: 24, height: 24 }} />
      }
      to={`${path}/create`}
      sx={{
        borderRadius: (theme) => theme.spacing(1),
        color: 'rgba(33, 150, 246, 1)',
        backgroundColor: 'rgba(238, 247, 254, 1)',
        border: '1px solid rgba(33, 150, 246, 0.175)',
        fontWeight: 'bold',
        '&:hover': {
          backgroundColor: 'rgba(238, 247, 254, 1)',
        },
        '&:focus': {
          backgroundColor: 'rgba(238, 247, 254, 1)',
        },
        '&:active': {
          backgroundColor: 'rgba(238, 247, 254, 1)',
        },
      }}
    >
      {label}
    </ButtonLink>
  )
}

export default memo(CreateButton)
