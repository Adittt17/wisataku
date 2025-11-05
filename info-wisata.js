import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ImageBackground } from 'react-native';
import Header from './header';
import Rating from './rating';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons/'; 
import KomentarModal from './komentar-modal'; 

export default function InfoWisata({ data, onKomentarBaru }) {
  const [detil, setDetil] = useState(false);
  const [modalVisible, setModalVisible] = useState(false); 

  const handlePressInfo = () => {
    setDetil(!detil);
  }; 
  const handlePressKomen = () => {
    setModalVisible(true);
  }; 
  
  const tampilanDetil = detil == true ? (
    <Text style={styles.detil}>{data.detil}</Text>
  ) : (
    <View />
  );

  return (
    <ImageBackground style={styles.container} source={data.gambar}>
      
      {/* --- (LANGKAH 2) KIRIM PROP BARU KE MODAL --- */}
      <KomentarModal 
        vis={modalVisible} 
        setVisible={setModalVisible}
        komentar={data.komentar}  
        onAddKomentar={onKomentarBaru}  
      /> 

      <Header teks="MARVEL" />
      <View style={styles.info}>
        <View style={styles.lokasi}>
          <Text style={styles.lokasiTeks}> {data.judul}</Text>
          <Rating hati={data.rating} />
        </View>
        <View style={styles.separator}></View>
        {tampilanDetil}

        <View style={styles.menuContext}>
          <TouchableOpacity style={styles.tombol} onPress={handlePressKomen}>
            <AntDesign name="comment" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.tombol} onPress={handlePressInfo}>
            <MaterialCommunityIcons name="account-details" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-end',
    height: '100%',
  },
  info: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
  lokasi: {
    paddingLeft: 27,
    paddingRight: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lokasiTeks: {
    flex: 1,
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  detil: {
    color: 'white',
    marginLeft: 30,
    marginRight: 30,
  },
  separator: {
    borderBottomColor: '#fff',
    borderBottomWidth: 2,
    width: 340,
    marginTop: 8,
    marginLeft: 30,
  },
  tombol: {
    marginBottom: 20,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 10,
    paddingRight: 10,
  },
  tombolTeks: {
    color: '#fff',
  },
  menuContext: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginRight: 20, 
  }, 
});