import { View, TextInput, TouchableOpacity,StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export const SearchBar = ({ searchKey, setSearchKey, search }) => {
  return (
    <View style={styles.container}>
      <View style={styles.boxsearch}>
        <TextInput
          style={{fontSize:12, marginHorizontal:10}}
          value={searchKey}
          placeholder="search by title"
          onChangeText={setSearchKey}
        />
      </View>

      <TouchableOpacity 
        onPress={search}
        style={styles.iconsearch}>
        <FontAwesome name="search" size={24} color="black"/>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex:1, 
    flexDirection:'row', 
    justifyContent:'space-evenly', 
    alignItems:"center"
  },
  boxsearch:{flex:1, 
    marginHorizontal:4, 
    height:'80%', 
    justifyContent:'center', 
    borderWidth:1, 
    borderRadius:25, 
    backgroundColor:'#F8F8F8'
  },
  iconsearch:{
    width:50, 
    height:50, 
    marginHorizontal:2,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:"#dddddd", 
    borderRadius:25
  }
});

