import {
  StyleSheet,
  View,
  Button,
  FlatList,
  ListRenderItem,
  Text,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import HashImage from './src/components/HashImage';

interface Image {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

const _renderItem: ListRenderItem<Image> = ({ item }) => {
  const _onPress = () => {};

  return (
    <TouchableOpacity onPress={_onPress} style={styles.imageContainer}>
      <HashImage style={styles.image} url={item?.download_url} />
      <Text>{item?.author}</Text>
    </TouchableOpacity>
  );
};

const _keyExtractor = (item: Image) => item?.id;

const App = () => {
  const [firstList, setFirstList] = useState([]);
  const [secondList, setSecondList] = useState([]);
  const [changePage, setChangePage] = useState(true);

  const toggle = () => {
    setChangePage(b => !b);
  };

  const getImages = async () => {
    try {
      const firstPage = await fetch(
        'https://picsum.photos/v2/list?page=1&limit=10',
      );
      setFirstList(await firstPage.json());

      const secondPage = await fetch(
        'https://picsum.photos/v2/list?page=2&limit=10',
      );
      setSecondList(await secondPage.json());
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getImages();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        keyExtractor={_keyExtractor}
        data={changePage ? firstList : secondList}
        renderItem={_renderItem}
      />

      <Button onPress={toggle} title={'Change list'} />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  imageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginHorizontal: 16,
    gap: 12,
  },
  image: {
    width: 100,
    height: 100,
  },
});
