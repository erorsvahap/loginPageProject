
import { Text, View, TextInput, StyleSheet } from 'react-native';
import React, { Component } from 'react';

export default class Input extends Component {
  state = {
    text: ''
  };

  focus = () => {
    this.textInput.focus();
  };

  render() {
    return (
      <View>
        <TextInput
          style={styles.input}
          {...this.props}
          value={this.state.text}
          ref={ref => {
            this.textInput = ref;
            if (this.props.inputRef) {
              this.props.inputRef(ref);
            }
          }}
          onChangeText={text => this.setState({ text })}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 2,
    borderColor: '#1572de',
    padding: 10,
    marginVertical: 2,
  },
});
