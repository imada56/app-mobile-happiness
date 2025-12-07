import {StyleSheet} from 'react-native';

export default StyleSheet.create({
    container:{ 
        width:360,
        height:240,
        marginTop:10,
        marginHorizontal:5,
        borderRadius:20,
        overflow:'hidden',
         backgroundColor:'rgba(255,255,255,0.7)',
    },
    whiteCont:{
        backgroundColor:'rgba(255,255,255,0.7)',
        padding:10,
        paddingTop:20,
        marginTop:100,
        marginBottom:12,
        marginHorizontal:20,
        borderRadius:10,
        flex:1,
        justifyContent:"center",
        alignItems:'flex-start',
        overflow:'hidden'

    },
    redCont:{
        backgroundColor:'red',
        borderRadius:10,
        paddingHorizontal:10,
        paddingVertical:5,

    },
    deadlineText:{
        color:'white',
        fontWeight:'bold',
        fontSize:11,
    },
    name:{
        color:'black',
        marginTop:5,
        fontSize:13,

    },
});