import React from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';

export default function ItemWisata({teks, gambar}) {
    return (
        <View style={styles.item}>
          <Text style={styles.teksWisata}>{teks}</Text>
          <Image style={styles.imageWisata} source={gambar} />
        </View>
    );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginLeft: 20,
    marginRight: 20,
  },
  imageWisata: {
    width: 60,
    height: 60,
    borderRadius: 15,
    flex: 1,
  },
  teksWisata: {
    margin: 20,
    marginLeft: 0,
    flex: 4,
  }
});