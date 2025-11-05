import React, { useState } from 'react';
import { StyleSheet, Text, View, Modal, TouchableOpacity, ScrollView, TextInput } from 'react-native';

export default function KomentarModal({ vis, setVisible, komentar, onAddKomentar }) {
  
  const isVisible = vis === true ? true : false;
  const [teksInput, setTeksInput] = useState('');


  const daftarKomentar = komentar.map( (kom) => {
    return(
      <View key={kom.id} style={styles.itemKomentar}>
        <Text style={styles.userKomentar}>{kom.from}</Text>
        <Text style={styles.teksKomentar}>{kom.teks}</Text>
      </View>
    );
  });

  const addKomentar = () => {
    onAddKomentar(teksInput);
    setTeksInput(''); 
  };

  return (
   <Modal
      animationType="fade"
       transparent={true}
        visible={isVisible}
    >
      <View style={styles.mmodal}> 
        <View style={styles.main}>
          <Text style={styles.teks}>Komentar Tentang Karakter Ini:</Text>
          <ScrollView>
            {/* Tampilkan daftar dari prop */}
            {daftarKomentar}
          </ScrollView>
          <TextInput
            style={styles.input}
            placeholder="Tambah Komentar"
            placeholderTextColor="#999"
            onChangeText={teks => setTeksInput(teks)}
            value={teksInput} 
          />
          <View style={styles.daftarTombol}>
            <TouchableOpacity style={[styles.tombol, styles.tombolTambah]} onPress={addKomentar}>
              <Text style={styles.tombolTeks}>TAMBAH</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tombol} onPress={() => setVisible(false)}>
              <Text style={styles.tombolTeks}>TUTUP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View> 
    </Modal>
  );
}
const styles = StyleSheet.create({
  mmodal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  main: {
    width: '90%', 
    maxHeight: '80%', 
    backgroundColor: '#222', 
    flexDirection: 'column',
    justifyContent: 'center',
    elevation: 10,
    borderRadius: 10, 
    padding: 20,
  },
  teks: {
    color: 'white', 
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    height: 40,
    marginVertical: 12, 
    borderWidth: 1,
    borderColor: '#555', 
    padding: 10,
    borderRadius: 5,
    color: 'white', 
    backgroundColor: '#333',
  },
  daftarTombol: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 15,
  },
  tombol: {
    backgroundColor: '#444', 
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginLeft: 10,
  },
  tombolTambah: {
    backgroundColor: '#E62429', 
  },
  tombolTeks: {
    color: 'white', 
    fontWeight: 'bold',
  },
  itemKomentar: {
    flexDirection: 'column',
    borderBottomWidth: 1,
    borderBottomColor: '#444', 
    paddingVertical: 10, 
    alignItems: 'center'  
  },
  userKomentar: {
    fontWeight: 'bold',
    color: '#E62429', 
    fontSize: 16,
    textAlign: 'center'  
  },
  teksKomentar: {
    color: 'white', 
    marginTop: 5,
    textAlign: 'center'  
  }
});