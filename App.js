import React from "react";
import Principal from "./src/Telas/Principal";
import Selecoes from "./src/Telas/Selecoes";
import Jogadores from "./src/Telas/Jogadores";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

function App() {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Principal">
        <Stack.Screen name="Principal" component={Principal}
          options={{
            title: "Copa do Mundo",
            headerStyle: { backgroundColor: "#1b5e20" },
            headerTintColor: '#FFD700'
          }}
        />
        <Stack.Screen name="Selecoes" component={Selecoes}
          options={{
            title: "Seleções Famosas",
            headerStyle: { backgroundColor: "#1b5e20" },
            headerTintColor: '#FFD700'
          }}
        />
        <Stack.Screen name="Jogadores" component={Jogadores}
          options={{
            title: "Jogadores Lendários",
            headerStyle: { backgroundColor: "#1b5e20" },
            headerTintColor: '#FFD700'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;