import { Text, TouchableOpacity, View,StyleSheet } from 'react-native';
import { Card, Avatar, Title, Paragraph } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';

export const RenderCard = ({setData,item})=>{
  const imguriavatar = {uri:item.avatar}
  const imguri = {uri:item.picture}

  const [likebutton,setLikeButton] = useState(false);
  const [commentbutton,setCommentButton] = useState(false);
  const [sharebutton,setShareButton] = useState(false);

  return(
    <View style={styles.container}>
      <Card style={{backgroundColor:'#FCFBFC'}}>
        <Card.Title
          left={()=>{
            return(
              <Avatar.Image size={50} source={imguriavatar}/>
            )
          }}
          right={()=>{
            return(
              <View style={styles.iconmassage}>
                <MaterialCommunityIcons name="android-messages" size={24} color="black"/>
              </View>
            )
          }}
          title={
            <View style={styles.title}>
                <Text style={{fontSize:20}}>{item.first_name}</Text>
            </View>
          }
          subtitle={
            <Text style={{fontSize:12,color:'gray'}}> 
                {new Date(item.BirthISODate).toLocaleDateString("th-TH",{day:"2-digit",month:"2-digit",year:"numeric"})}
              </Text>
          }


          titleNumberOfLines={0}  
        />
        
        <Card.Content>
          <Title>{item.title}</Title>
          <Paragraph>{item.massage}</Paragraph>
        </Card.Content>
        
        <View style={{ flexDirection: 'row' }}>
          {item.picture !== '' ? (
            <Card.Cover
            source={imguri}
            style={{ flex: 1, aspectRatio: 1 }}
            />
          ) : null}
        </View>

        {item.like !== 0 || item.comment !== 0 || item.shares !== 0 ?
          <View style={styles.activedata}>
            <Text style={{fontSize:12}}>
              {item.like !== 0 ? `${item.like} likes` : ''}
            </Text>

            <Text style={{fontSize:12}}>
              {item.comment !== 0 ? `${item.comment} comments` : ''}
              {item.shares !== 0 ? ` ${item.shares} shares` : ''}
            </Text>
          </View>
          : ''
        }

        <Card.Actions style={{borderTopWidth:1 ,borderBlockColor:'#d4d4d4'}}>
            <View style={styles.buttonmain}>
              <TouchableOpacity style={styles.button} 
                onPress={()=>{
                  setLikeButton(!likebutton);
                  console.log(likebutton)
                  setData(prevData =>
                    prevData.map(data=>data.id === item.id ? {...data, like: data.like+(likebutton ? -1 : 1)} : data)
                  );
                }}>

                <AntDesign name="like2" size={18} color="black" paddingHorizontal='5'/>
                <Text style={{fontSize:16}}>Like</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}
                onPress={()=>{
                  setCommentButton(!commentbutton); 
                  console.log(commentbutton)
                  setData(prevData =>
                    prevData.map(data=>data.id === item.id? { ...data, comment: data.comment+(commentbutton ? -1 : 1)} : data)
                  );

                }}>

                <FontAwesome name="comment-o" size={18} color="black" paddingHorizontal='5'/>
                <Text style={{fontSize:16}}>Comment</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}
                onPress={()=>{
                  setShareButton(!sharebutton); 
                  console.log(sharebutton)
                  setData(prevData =>
                    prevData.map(data=>data.id === item.id? { ...data, shares: data.shares+(sharebutton ? -1 : 1)} : data)
                  );
                }}>

                <AntDesign name="sharealt" size={18} color="black" paddingHorizontal='5'/>
                <Text style={{fontSize:16}}>Share</Text>
              </TouchableOpacity>
            </View>
        </Card.Actions>
      </Card>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1, 
    margin:10
  },
  title:{
    flex:1, 
    flexDirection:'row', 
    justifyContent:'space-between',
    alignItems:'center'
  },
  iconmassage:{
    width:50,
    height:50,
    justifyContent:'center', 
    alignItems:'center'
  },
  activedata:{
    flexDirection:'row',
    justifyContent:'space-between',
    padding:5,
    paddingHorizontal:15
  },
  button:{
    flexDirection:'row',
    alignItems:'center'
  },
  buttonmain:{
    flex:1,
    flexDirection:'row',
    justifyContent:'space-evenly'
  }
});