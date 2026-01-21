// components/InputFile.tsx
import React from "react";
import { TextInput, StyleSheet, TextInputProps } from "react-native";

type Props = TextInputProps &{
  placeholder: string;
};

const InputFile = ({ placeholder ,...res}: Props) => {
  return (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor="#888"
      style={styles.input}
      autoCapitalize="none"
      {...res}
    />
  );
};

export default InputFile;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#FAF7F0",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    fontSize: 16,
    color: "#000",
    marginBottom: 16,
    width:'90%'
  },
});
