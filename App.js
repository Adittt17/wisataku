import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import ItemWisata from './item-wisata';
import InfoWisata from './info-wisata';

const dataWis = [
  {
    id: 0, 
    judul: 'THANOS',
    gambar: require('./assets/thanos.jpeg'),
    rating: 4, 
    detil: 'Thanos, sang Mad Titan, adalah salah satu penjahat paling kuat di alam semesta, bertujuan mengumpulkan semua Infinity Stones untuk melenyapkan setengah populasi.',
    komentar: [ 
      { id: 1, from: 'TonyStark', teks: 'Dia tak terhindarkan.' },
      { id: 2, from: 'SteveRogers', teks: 'Aku bisa melakukan ini seharian.' }
    ]
  },
  {
    id: 1, 
    judul: 'THOR',
    gambar: require('./assets/thor.jpg'),
    rating: 4, 
    detil: 'Thor Odinson adalah Pangeran Asgard, Dewa Petir. Dia menggunakan palu Mjolnir (dan kemudian Stormbreaker) untuk melindungi Sembilan Alam.',
    komentar: [ 
      { id: 1, from: 'Loki', teks: 'Aku harusnya yang jadi raja!' }
    ]
  },
  {
    id: 2, 
    judul: 'IRON MAN',
    gambar: require('./assets/iron-man.jpg'),
    rating: 3, 
    detil: 'Tony Stark, seorang jenius, miliarder, playboy, dan filantropis. Dia menciptakan baju zirah berteknologi tinggi untuk menjadi Iron Man dan melindungi dunia.',
    komentar: [] 
  },
  {
    id: 3, 
    judul: 'HULK',
    gambar: require('./assets/hulk.jpg'),
    rating: 2, 
    detil: 'Dr. Bruce Banner, seorang ilmuwan yang terkena radiasi gamma. Saat marah, dia berubah menjadi monster hijau raksasa yang sangat kuat yang dikenal sebagai Hulk.',
    komentar: [
      { id: 1, from: 'Valkyrie', teks: 'Teman besar.' }
    ]
  },
  {
    id: 4, 
    judul: 'CAPTAIN AMERICA',
    gambar: require('./assets/captain-america.jpg'), 
    rating: 4,
    detil: 'Steve Rogers, seorang prajurit super dari Perang Dunia II. Dikenal karena perisai vibranium dan kompas moralnya yang kuat, dia adalah pemimpin Avengers.',
    komentar: []
  },
];

const generateKey = (pre) => {
  return `${pre}_${new Date().getTime()}`;
}

export default function App() {
  
  const [terpilih, setTerpilih] = useState(0);
  
  const [listKarakter, setListKarakter] = useState(dataWis);

  const ubahWisata = (id) => {
    setTerpilih(id);
  };

  const handleTambahKomentar = (teksBaru) => {
    const newComment = {
      id: generateKey('komen'),
      from: 'Pahlawan Baru',
      teks: teksBaru
    };

    const newDataKarakter = listKarakter.map(karakter => {
      if (karakter.id === terpilih) {
        return {
          ...karakter, 
          komentar: [...karakter.komentar, newComment] 
        };
      }
      return karakter;
    });
    setListKarakter(newDataKarakter);
  };

  const daftarLain = listKarakter.map((wis) => { 
    if (wis.id != terpilih) { 
      return (
        <TouchableOpacity key={wis.id} onPress={() => ubahWisata(wis.id)}>
          <ItemWisata teks={wis.judul} gambar={wis.gambar} />
        </TouchableOpacity>
      );
    } else {
      return (<View key={wis.id} />); 
    }
  });

  return (
    <View style={styles.container}>
      <View style={styles.bagAtas}>
        {/* --- (LANGKAH 4) KIRIM FUNGSI BARU KE INFO-WISATA --- */}
        <InfoWisata 
          data={listKarakter[terpilih]} 
          onKomentarBaru={handleTambahKomentar} 
        /> 
      </View>
      <View style={styles.bagBawah}>
        <Text style={styles.teksDaftarWisata}>KARAKTER LAINNYA</Text>
        <ScrollView style={styles.daftarWisata}>
          {daftarLain} 
        </ScrollView>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  bagAtas: {
    flex: 7,
  },
  bagBawah: {
    flex: 3,
    backgroundColor: 'white',
  },
  teksDaftarWisata: {
    color: '#000',
    backgroundColor: '#fff',
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: -30,
    paddingLeft: 20,
    paddingTop: 10,
    borderRadius: 10,
  },
  daftarWisata: {
    flexDirection: 'column',
    marginTop: 10,
  },
});
