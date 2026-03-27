import { Text, View, StyleSheet } from "react-native";
import {Link} from 'expo-router';
import { Image } from 'expo-image';
import Button from "@/components/Button";

import ImageViewer from "@/components/ImageViewer";

const PlaceholderImage = require("@/assets/images/background-image.png")

export default function Index() {
  return (
    <View
      style ={styles.container}
    >
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage}/>

      </View>
      <View style={styles.footerContainer}>
        <Button theme='primary' label='Choose a photo'></Button>
        <Button label='non'></Button>

      </View>
      
    </View>
  );
}




const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#335182',
    alignItems: 'center',
    // padding: 10
  },
  imageContainer:{
    flex:1,
  },
  footerContainer: {
    flex: 1 /3,
    alignItems: 'center',
  },
  
})