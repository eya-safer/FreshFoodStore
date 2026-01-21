import {
  View,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";
import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import EditImage from "../editImage";
const Colors = {
  black: "#000",
  gray: "#888",
  bleu: "#0000FF",
  beige: "#F5F0E6",
  Bclair: "#FCFBF7",
  Bclair2: "#FAF7F0",
  vert: "#12322E",
  white: "#FFFFFF",
  grayC: "#e0e0e0",
};
const sizes = {
  xSmall: 10,
  small: 12,
  medium: 16,
  large: 20,
  xlarge: 24,
  xxlarge: 44,
};
const WelcomePage = () => {
   const [isEditImageVisible, setIsEditImageVisible] = useState(false);
  return (
    <View style={styles.container}>
      
      <Text style={styles.welcomeTxt}> Fresh Food</Text>

      <View style={styles.search}>
        <TouchableOpacity>
          <Feather name="search" sizes={24} style={styles.searchIcon} />
        </TouchableOpacity>
        <View style={styles.searchW}>
          <TextInput
            style={styles.searchInput}
            value=""
            onPressIn={() =>{}}
            placeholder="what are you looking for"
            
          />
        </View>
        <View>
          <TouchableOpacity style={styles.searchbtn}>
          <Ionicons
            name="camera-outline"
            size={sizes.xlarge}
            color={Colors.Bclair2}
            onPress={() => setIsEditImageVisible(true)}
          />
        </TouchableOpacity>
        </View>
      </View>
      {/* Modal pour la recherche par image */}
            <Modal
              visible={isEditImageVisible}
              transparent
              animationType="slide"
              onRequestClose={() => setIsEditImageVisible(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalBox}>
                  <EditImage onClose={() => setIsEditImageVisible(false)} />
                </View>
              </View>
            </Modal>
    </View>
  );
};
export default WelcomePage;
const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: Colors.beige,
  },
  welcomeTxt: {
    fontFamily: "bold",
    fontSize: sizes.xxlarge - 6,
    marginTop: sizes.small,
    color: Colors.gray,
    marginHorizontal: sizes.small,
  },
  search: {
    flexDirection: "row",
    justifyContent: "center",
    alignContent: "center",
    marginHorizontal:sizes.small,
    backgroundColor: Colors.white,
    borderRadius: sizes.medium,
    marginVertical: sizes.medium,
    height: 50,
  },
  searchIcon: {
    marginHorizontal: 20,
    color: Colors.gray,
    marginTop:sizes.medium
  },
  searchW: {
    flex: 1,
    backgroundColor: Colors.white,
    marginRight: sizes.xSmall,
    borderRadius: sizes.xSmall,
  },
  searchInput: {
    fontFamily: "regular",
    width: "100%",
    height: "100%",
    paddingHorizontal: sizes.small,
    color:Colors.gray
  },
  searchbtn: {
    width: 50,
    height: "100%",
    borderRadius: sizes.medium,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.vert,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalBox: {
    backgroundColor: Colors.white,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 200,
    maxHeight: "70%", 
  },
});
