import { View, Text, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './styles'
import { FlatList } from 'react-native-gesture-handler'
import axios from 'axios'

const CardPub = () => {

    const data =[
        {
            id:1,
            title: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ex, eum.",
            image: 'https://img.freepik.com/free-photo/front-view-little-presents-pink-table_140725-136126.jpg?semt=ais_hybrid&w=740'
        },
         {
            id:2,
            title: 'ipsum dolor Lorem ipsum dolor sit amet. sit, amet consectetur adipisicing.',
            image: 'https://media.istockphoto.com/id/460067203/photo/colorful-gift-boxes.jpg?s=612x612&w=0&k=20&c=VF7Q1MsIdKeL7HHp2605bNDqiVBw5viOtZxFgwLtCOc='
        },
         {
            id:3,
            title:" saepe ex recusandae eaque sapiente a, magnam, autem asperiores id quas dolor! Vero voluptas nam ipsam provident velit autem. Incidunt?",
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe1e9YBCdESxajGJeb2BfTcd7F8IoP8xZKgUhLS_ZrMmNYXMgbVjx18URe6zaDzsj9wT0&usqp=CAU'
        },
    ]
  
  const [articles,setArticles]=useState([])   

  useEffect(()=>{
   getHeadLines();
  },[]);

  function getHeadLines(){
    const url ="https://newsapi.org/v2/top-headlines?country=us&apiKey=aec6b5d03e5b48e2a26321266d91a67f"
    axios.get(url).then((res)=>{
      const newArticles = res.data?.articles; 
      
      setArticles(newArticles);

    }).catch((err)=>{
      console.log('request Err :',err)
    })
  }

    function renderCardPub(item:any) {
        return (
            <ImageBackground
                source={{
                    uri: item.urlToImage
                }}
                style={styles.container}>
                <View style={styles.whiteCont}>
                    <View style={styles.redCont}>
                        <Text style={styles.deadlineText}> {item.title} </Text>
                    </View>

                    <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail" >
                        {item.description}
                    </Text>
                </View>
            </ImageBackground>
        )
    }

    return (
    <FlatList 
    data={articles} 
    renderItem={({item})=>renderCardPub(item)} 
    horizontal={true}
    showsHorizontalScrollIndicator={false}
    />
        
    )
    
}

export default CardPub
