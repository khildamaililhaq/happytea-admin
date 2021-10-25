import { memo } from 'react'
import { SvgImage, ButtonLink } from '@sanlog/components'
import { ReactComponent as AddIcon } from '@assets/add_icon.svg'
import { useRouteMatch } from 'react-router-dom'

function CreateButton(props) {
  const { label } = props
  const { path } = useRouteMatch()

  return (
    <ButtonLink
      disableElevation
      color="primary"
      variant="contained"
      startIcon={<SvgImage icon={AddIcon} sx={{ color: 'white', width: 24, height: 24 }} />}
      to={`${path}/create`}
    >
      {label}
    </ButtonLink>
  )
}

export default memo(CreateButton)
