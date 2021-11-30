import TextFieldNumber from './TextFieldNumber'

function TextFieldBankAccount(props) {
  return <TextFieldNumber {...props} format="#### #### #### ####" />
}

export default TextFieldBankAccount
