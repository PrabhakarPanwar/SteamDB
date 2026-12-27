import { Tabs } from "expo-router";

function Tablayout() {
  return (
    <Tabs screenOptions={{}}>
      <Tabs.Screen
        options={{ headerShown: false, title: "Home" }}
        name="index"
      />
      <Tabs.Screen options={{ title: "Contact" }} name="contact" />
      <Tabs.Screen options={{ title: "Package" }} name="package" />
      <Tabs.Screen options={{ title: "Deal" }} name="deal" />
    </Tabs>
  );
}

export default Tablayout;
