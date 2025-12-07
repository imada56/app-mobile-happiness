import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  StyleSheet,
  ScrollView,
}from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
}from "@react-navigation/drawer";
import Icon from "react-native-vector-icons/Ionicons";
import { Row } from "native-base";
import CardPub from "./src/screen/homeScreen/CardPub/CardPub";
import CardProduit from "./src/screen/homeScreen/CardProduit/CardProduit";
import axios from "axios";
import { background } from "native-base/lib/typescript/theme/styled-system";

const Drawer = createDrawerNavigator();



function HomeScreen() {
  const [nom,setNom]=React.useState('Abidi');


  const toggleNom = () => {
    setNom((prevNom) => (prevNom === "Abid" ? "Zian Chrif" : "Abid"));
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ 
    paddingBottom: 20,
    alignItems: 'center',
  }}>
     
        <CardPub/>
         <View style={{backgroundColor:''}}> 
      <Text>Nom : {nom} </Text>
      <TouchableOpacity  onPress={toggleNom}>
        <Text style={{color:'red'}}>Click Me</Text>
      </TouchableOpacity>
     </View>
        <CardProduit/>
        
    
     </ScrollView>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.screen}>
      <Text>⚙️ Paramètres</Text>
    </View>
  );
}

// ✅ Header personnalisé
function CustomHeader({ navigation }: { navigation: any }) {
  const [expanded, setExpanded] = React.useState(false);
  const widthAnim = React.useRef(new Animated.Value(0)).current;

  const toggleSearch = () => {
    setExpanded(!expanded);
    Animated.timing(widthAnim, {
      toValue: expanded ? 0 : 180, // largeur max
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  return (
    <View style={styles.header}>
      {/* Bouton menu (3 traits) */}
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Icon name="menu" size={28} color="black" />
      </TouchableOpacity>
      {/* Nom de l'app */}
      <View style={styles.view}>
       <Text style={styles.title  }> Happiness </Text>
      <Icon 
       name="gift-outline" 
       size={26}
       color="#ff4081" />
      </View>
      
      
      {/* Recherche */}
      <View style={styles.searchContainer}>
        <Animated.View style={[styles.inputWrapper, { width: widthAnim }]}>
          <TextInput
            placeholder="Chercher..."
            placeholderTextColor="#999"
            style={styles.input}
            autoFocus={expanded}
          />
        </Animated.View>
        <TouchableOpacity onPress={toggleSearch}>
          <Icon name="search" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ✅ Drawer personnalisé
function CustomDrawerContent(props: any) {
  return (

    <DrawerContentScrollView {...props}>

 
      <TouchableOpacity onPress={() => props.navigation.navigate("Home")}>
        <Text style={styles.menuItem}>🏠 Accueil</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => props.navigation.navigate("Settings")}>
        <Text style={styles.menuItem}>⚙️ Paramètres</Text>
      </TouchableOpacity>
      
    </DrawerContentScrollView>
    
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props:any) => <CustomDrawerContent {...props} />}
        screenOptions={{ header: (props:any) => <CustomHeader {...props} /> }}
      >
        <Drawer.Screen name="Home" component={HomeScreen} />
        <Drawer.Screen name="Settings" component={SettingsScreen} />
      </Drawer.Navigator>
       
    </NavigationContainer>
   
  );
}

const styles = StyleSheet.create({
  
  screen: {flex:1, flexDirection:'column' ,paddingHorizontal:10 },
  header: {
    height:80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#fff",
    elevation: 4, // petite ombre Android
  },
  title: {fontFamily: "Pacifico-Regular", fontSize: 20,flexDirection: "row", fontWeight: "bold" ,color:"#ff4081"},
  searchContainer: { flexDirection: "row", alignItems: "center" },
  inputWrapper: {
    height: 35,
    marginRight: 10,
    overflow: "hidden",
  },
  input: {
    flex: 1,
    height: "100%",
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  menuItem: {
    fontSize: 18,
    padding: 15,
  },
  view:{
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",    
  }
});
