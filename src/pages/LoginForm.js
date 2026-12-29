
import { StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'
import Input from '../components/Input' 
import MyButton from '../components/MyButton'

export default class LoginForm extends Component {
  render() {
    return (
      <View>
        <Text style={styles.singInText}>Sing In </Text>
        
        <Input  
          returnKeyType={"next"}
          placeholder="Username"
          onSubmitEditing={() => this.passwordInput.focus()}
        />

        <Input 
        
          secureTextEntry={true}
          placeholder="Password"
          inputRef={input => this.passwordInput = input}
          returnKeyType={"go"}
        />
        <MyButton
        color={"#f1f1f1"}
        backgroundColor={"#0065e0"}
        text={"Sing In Now"}
        
        />
       
      </View>
    )
  }
}

const styles = StyleSheet.create({
  singInText: {
    marginVertical: 5,
    fontSize: 17,
    color: '#333',
    fontWeight: 'bold',
  }
});
