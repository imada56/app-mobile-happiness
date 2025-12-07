import React from 'react';
import { View, Text, ImageBackground, ScrollView, StyleSheet } from 'react-native';

export default function CardProduit() {
  const data = [
    {
      id: 1,
      title: "",
       prix:3100,
      image: "https://pycca.vteximg.com.br/arquivos/ids/275442-600-600/201723.png?v=638743015130700000"
    },
    {
      id: 2,
      title: '',
       prix:3100,
      image: 'https://pngimg.com/uploads/labubu/labubu_PNG38.png'
    },
    {
      id: 3,
      title: "",
       prix:3100,
      image: "https://lilthinga.com/cdn/shop/files/2023-05-15125928.png?v=1684170025"
    },
     {
      id: 1,
      title: "",
       prix:3100,
      image: 'https://www.wamia.tn/media/catalog/product/cache/77e000fbeece55e92f64fab77b1b3be8/stitch-Photoroom_1.jpg'
    },
    {
      id: 2,
      title: '',
       prix:3100,
      image: 'https://m.media-amazon.com/images/I/61CEyuuj4UL.jpg'
    },
    {
      id: 3,
      title: " ",
      prix:4250,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhHcc-pGyAStf1HDSfPYKIowiQI0Tv8wl68w&s"
    },
     {
      id: 1,
      title: "",
      prix:3100,
      image: 'https://acacuss.com/cdn/shop/files/e105b70d-0bf6-4374-a4d2-81e8944f7aa7.png?v=1708981684'
    },
    {
      id: 2,
      title: '',
      prix:1250,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdTP__NlFPxdgYDyUJfsbhJMCtBx66fk2kpQ&s'
    },
    {
      id: 3,
      title: "",
      prix:5400,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdQWlmCdjzNpoeCDagP63kTOSdrBRMZ3NeJLkQTLBvFVBX23pAfQ1ioekDYo4_rbQGwU4&usqp=CAU"
    },
      {
      id: 3,
      title: "",
      prix:250,
      image: 'https://cdn.youcan.shop/stores/057e1b5f93eab8ffb6ac2eaf23067297/products/leUsBm1Lhzk5pCXxH3OLxcLYzY7nJvjrN9M8WndP_lg.png'
    },
    
   
  ];

  return (
    <View >
      <Text style={styles.title}>Top New</Text>
      
        <View style={styles.grid}>
          {data.map((item, index) =>(
            <ImageBackground key={index} source={{ uri: item.image }} style={styles.container}>
              <Text style={styles.imageText}>{item.title}</Text>
              <Text style={styles.imageText}>{item.prix} $</Text>
            </ImageBackground>
          ))}
        </View>
     
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'left',
    marginLeft: 20,
    marginVertical:10,
    color:'green'
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  container: {
    width: 175,
    height: 220,
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius:18,
    overflow:'hidden'
  },
  imageText: {
    color: '#21d85bff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
