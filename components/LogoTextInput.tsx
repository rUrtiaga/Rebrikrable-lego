import { StyleSheet, TextInputProps } from "react-native";
import React from "react";
import {
  NativeViewGestureHandlerProps,
  TextInput,
} from "react-native-gesture-handler";
import { useThemeColor } from "@/hooks/useThemeColor";

export default function LogoTextInput(
  props: React.JSX.IntrinsicAttributes &
    TextInputProps &
    NativeViewGestureHandlerProps &
    React.RefAttributes<React.ComponentType<any>>
) {
  const primary = useThemeColor({}, "primary");
  const inputStyle = {
    ...styles.input,
    borderColor: primary,
    color: primary,
    ...(props.style as Object),
  };

  return (
    <TextInput
      style={inputStyle}
      placeholder={props.placeholder}
      value={props.value}
      onChangeText={props.onChangeText}
      secureTextEntry={props.secureTextEntry}
      placeholderTextColor={"grey"}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    fontFamily: "SpaceMono",
    fontSize: 16,
    borderStyle: "solid",
    borderWidth: 5,
    borderRadius: 5,
    borderCurve: "circular",
    minWidth: 250,
    minHeight: 40,
    padding: 8,
    margin: 6,
  },
});
