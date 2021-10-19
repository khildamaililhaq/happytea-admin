import Login from '@root/screens/Auth/Login'
import ForgotPassword from '@screens/Auth/ForgotPassword'
import ResetPassword from '@screens/Auth/ResetPassword'
import { Switch, Route, Redirect } from 'react-router-dom'
import { memo } from 'react'
import Layout from '@screens/Auth/Layout'
import path from '@config/path'

function Auth() {
  return (
    <Layout>
      <Switch>
        <Route path={path.login} component={Login} />
        <Route path={path.forgotPassword} component={ForgotPassword} />
        <Route path={`${path.resetPassword}/:key`} component={ResetPassword} />
        <Route path="*">
          <Redirect to={path.error404} />
        </Route>
      </Switch>
    </Layout>
  )
}

export default memo(Auth)
