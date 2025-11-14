import { Text, TouchableOpacity, View, Image } from "react-native";
import React from "react";

const ProductCard = (props: any) => {
  return (
    <TouchableOpacity
      className="bg-white rounded-lg p-2 mb-3 border border-gray-200/60 w-[22%]"
      activeOpacity={0.85}
      onPress={props.onPress}
    >
      <Image
        className="w-full aspect-square rounded-md mb-1"
        source={{ uri: props.image }}
        resizeMode="cover"
      />
      <Text className="text-xs font-medium text-gray-900" numberOfLines={1}>
        {props.name}
      </Text>

      <Text className="text-sm font-semibold text-red-500 mt-0.5">
        ฿{props.price}
      </Text>
    </TouchableOpacity>
  );
};

export default ProductCard;
