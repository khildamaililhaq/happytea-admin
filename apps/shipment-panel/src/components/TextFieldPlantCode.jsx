import TextFieldRegex from './TextFieldRegex'

function TextFieldPlantCode(props) {
  return <TextFieldRegex {...props} regex={/[^\d]/} maxLength={4} />
}

export default TextFieldPlantCode
