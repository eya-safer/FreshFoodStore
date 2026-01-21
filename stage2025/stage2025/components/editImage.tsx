import React, { useRef } from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

type Props = {
  onClose: () => void; // Ajoutez cette ligne
};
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

const EditImage = ({ onClose }: Props) => { 
  const bs = useRef<{ snapTo: (index: number) => void } | null>(null);

  const takePhoto = () => {
    launchCamera(
      { mediaType: "photo" },
      (response) => {
        if (response.didCancel) {
          console.log("User cancelled camera");
        } else if (response.errorCode) {
          console.log("Camera Error: ", response.errorMessage);
        } else {
          console.log("Photo: ", response.assets);
        }
      }
    );
  };
const chooseFromGallery = () => {
    launchImageLibrary(
      { mediaType: "photo" },
      (response) => {
        if (response.didCancel) {
          console.log("annulé");
        } else if (response.errorCode) {
          console.log("Erreur: ", response.errorMessage);
        } else {
          console.log("Image: ", response.assets);
        }
      }
    );
  };
  const renderInner = () => (
    <View style={styles.panel}>
      <View style={{ alignItems: "center" }}>
        <Text style={styles.panelTitle}>Upload Photo</Text>
      </View>

      <TouchableOpacity style={styles.panelButton} onPress={takePhoto}>
        <Text style={styles.panelButtonTitle}>Take Photo</Text>
      </TouchableOpacity>
<TouchableOpacity style={styles.panelButton} onPress={chooseFromGallery}>
        <Text style={styles.panelButtonTitle}>choose from galerie </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.panelButton}
        onPress={onClose} 
      >
        <Text style={styles.panelButtonTitle}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );

  return renderInner();
};

export default EditImage;

const styles = StyleSheet.create({
  panel: {
    padding: 20,
    backgroundColor: Colors.beige,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  panelButton: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: Colors.vert,
    alignItems: "center",
    marginVertical: 5,
    width: "100%",
  },
  panelButtonTitle: {
    fontSize: 16,
    color: Colors.white,
    fontWeight: "bold",
  },
});