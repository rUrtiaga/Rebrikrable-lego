import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { useThemeColor } from "@/hooks/useThemeColor";

export enum DotPosition {
  topLeft = "topLeft",
  topRight = "topRight",
  bottomLeft = "bottomLeft",
  bottomRight = "bottomRight",
}

const Dot = (props: { position: DotPosition }) => {
  const secondary = useThemeColor({}, "secondary");
  const lightPrimary = useThemeColor({}, "lightPrimary");

  const dotStyle = {
    ...styles.dot,
    borderColor: secondary,
    backgroundColor: lightPrimary,
    ...styles[props.position],
  };

  return <View style={dotStyle} />;
};

const styles = StyleSheet.create({
  dot: {
    position: "absolute",
    shadowColor: "black",
    shadowOpacity: 0.3,
    elevation: 4,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    width: 14,
    height: 14,
    borderRadius: 50,
    zIndex: 50,
    shadowOffset: { width: 1, height: 1 },
  },
  topLeft: {
    top: 4,
    left: 4,
  },
  topRight: {
    top: 4,
    right: 4,
  },
  bottomLeft: {
    bottom: 4,
    left: 4,
  },
  bottomRight: {
    bottom: 4,
    right: 4,
  },
});

export default Dot;
