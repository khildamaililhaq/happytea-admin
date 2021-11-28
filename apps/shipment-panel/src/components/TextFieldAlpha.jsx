/* eslint-disable no-unused-vars */
import TextFieldRegex from './TextFieldRegex'

function TextFieldAlpha(props) {
  return <TextFieldRegex regex={/[^a-zA-Z\s]+/} {...props} />
}

export default TextFieldAlpha
