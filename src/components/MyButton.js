import { Text, View ,StyleSheet,TouchableOpacity} from 'react-native'
import React, { Component } from 'react'
import PropTypes from 'prop-types'

export default class MyButton extends Component {
   
  render() {
     const {color,backgroundColor}= this.props;

    return (
        <TouchableOpacity style={[styles.button,{backgroundColor}]}>
            <Text style={[styles.text,{color}]}>{this.props.text}</Text>
        </TouchableOpacity>
      
    )
  }
}
MyButton.propTypes={
    text:PropTypes.string.isRequired,
    backgroundColor:PropTypes.string,
    color:PropTypes.string
}


const styles = StyleSheet.create({
    button:{
        paddingVertical:10,
        paddingHorizontal:8,
        borderRadius:3,
        alignItems:'center'

    },
    text:{
        fontSize:14,

    }

});
