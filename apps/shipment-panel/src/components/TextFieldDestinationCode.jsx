import TextFieldRegex from './TextFieldRegex'

function TextFieldDestinationCode(props) {
  return <TextFieldRegex {...props} regex={/[^a-zA-Z]/} maxLength={3} />
}

export default TextFieldDestinationCode
