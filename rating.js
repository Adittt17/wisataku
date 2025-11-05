import React from 'react';
import { StyleSheet, View, } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

export default function Rating({hati}) {
    const deretHati = [1, 2, 3, 4, 5];
    const iconRating = deretHati.map(
        h => {
            if(h <= hati)
                 return (<AntDesign key={h} name="star" color="red" />);
            else
                 return (<AntDesign key={h} name="star" color="white" />);
        }
    );

    return (
        <View style={styles.rating}>
            {iconRating}
        </View>
    );
}

const styles = StyleSheet.create({
    rating: {
        width: 80,
        paddingLeft: 10,
        flexDirection: 'row',
        alignSelf: 'center',
        justifyContent: 'space-evenly'
      },
});