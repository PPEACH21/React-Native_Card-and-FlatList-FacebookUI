import { FlatList, View } from 'react-native';
import { useState } from 'react';
import Constants from 'expo-constants'

import * as posts from './src/data.json';
import { RenderCard } from './src/Card/RenderCard';
import { SearchBar } from './src/Card/searchbar';

export default function App() {
  const [data,setData] = useState(posts.posts);
  const [searchKey,setSearchKey] = useState('');
  const [ref,setRef] = useState(null);

  const Search = () => {
    const numindex = data.findIndex((obj) =>
      obj.title.toLowerCase().includes(searchKey.toLowerCase())
    );  

    console.log("index:", numindex);
    if(numindex!==-1){          
        ref.scrollToIndex(
          {
            index:numindex,
            animated:true,
            viewPosition:0
          }
        )
      }
    };

  return(
    <View style={{flex:1,paddingTop: Constants.statusBarHeight}}>
      <View style={{flex:1}}>
        <SearchBar searchKey={searchKey} setSearchKey={setSearchKey} search={Search}/>
      </View>
      <View style={{flex:16}}>
        <FlatList
          style={{flex:1}}
          data={data}
          ref={(ref) => setRef(ref)}
          renderItem={({item})=>(<RenderCard item={item} setData={setData}/>)}
        />
      </View>
    </View>
  );
}

