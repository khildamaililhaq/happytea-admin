/* eslint-disable no-unused-vars */
import TextFieldRegex from './TextFieldRegex'

function TextFieldPlantCode(props) {
  return <TextFieldRegex {...props} regex={/[^\d]+/} maxLength={10} />
}

export default TextFieldPlantCode
