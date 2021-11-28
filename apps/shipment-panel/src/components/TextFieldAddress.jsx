/* eslint-disable no-unused-vars */
import TextFieldRegex from './TextFieldRegex'

function TextFieldAddress(props) {
  return <TextFieldRegex regex={/[^a-zA-Z0-9,.\s()#]+/} {...props} />
}

export default TextFieldAddress
