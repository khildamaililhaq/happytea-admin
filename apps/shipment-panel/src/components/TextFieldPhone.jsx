import TextFieldNumber from './TextFieldNumber'

function TextFieldPhone(props) {
  return <TextFieldNumber {...props} label="No. Handpohone" format="###  ###  ###  ###  ###" />
}

export default TextFieldPhone
