import { Button } from '@sanlog/components'
import { Link } from 'react-router-dom'

function ButtonLink(props) {
  return <Button {...props} component={Link} />
}

export default ButtonLink
