import ProductCard from "./components/ProductCard";
import "./global.css";
import { Text, View, ScrollView, Alert } from "react-native";
import products from "./data";

export default function App() {
  return (
    <View className="flex-1 bg-gray-100">
      <View className="w-full bg-blue-500 py-6 shadow-lg">
        <Text className="text-2xl font-bold text-white text-center">
          🛒 PAN WATCH SHOP
        </Text>
      </View>
      <ScrollView className="px-2 pt-4">
          <View className="flex-row flex-wrap justify-between gap-y-3">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              image={p.image}
              onPress={() => Alert.alert("Click", p.name)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
