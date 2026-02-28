import React, { useState } from 'react';
import { Text, StyleSheet, View, FlatList, TouchableOpacity, Modal, Alert, Image, ScrollView} from 'react-native'


export default function Orders() {
const stands = [
  { id: '1', name: 'Star Platinum' },
  { id: '2', name: 'The World' },
  { id: '3', name: 'Crazy Diamond' },
  { id: '4', name: 'Killer Queen' },
  { id: '5', name: 'Hierophant Green' },
  { id: '6', name: 'Weather Report' },
  { id: '7', name: 'The Fool' }
];
const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView>
      <View style={{marginBottom: 50, backgroundColor: 'lightgrey', height: '100%'}}>
        <Text style={styles.title}> 
            Orders Screen! 
        </Text>
        <Text style={styles.txt}> List of Stands (Fighting Spirit)</Text>
        
        <View>
        <FlatList
          data={stands}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={{ marginBottom: 10, marginVertical: 30 }}>
            <Text style={styles.card}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
        </View>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={{ marginTop: 20, padding: 10, backgroundColor: "green", borderRadius: 5, width: 150, alignItems: "center", alignSelf: 'center' }}>
          <Text style={{ color: "white", fontWeight: 'bold' }}>Show Modal</Text>
        </TouchableOpacity>
        <Modal
  visible={modalVisible}
  animationType="slide"
>
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(153, 3, 3, 0.84)' }}>
    
    <Text style={{ fontSize: 20, marginBottom: 10, fontWeight: 'bold' }}>
      This is a modal
    </Text>

    <TouchableOpacity
      onPress={() => {
        setModalVisible(false);
        Alert.alert('Modal Closed');
      }}
      style={{
        padding: 10,
        backgroundColor: '#ebacac',
        borderRadius: 5
      }}
      
    >
      <Image source={{uri: 'https://static.tvtropes.org/pmwiki/pub/images/8be75199_9f29_4387_89b5_bb99136bd276.png'}} 
        style={{width: 200,
         height: 150,
          marginBottom: 5,
          borderRadius: 10,
          borderWidth: 2,
          borderColor: 'white',
        }} />
      <View>
        <Text style={{ color: 'white', fontWeight: 'bold', alignSelf: 'center' }}>
          Close
        </Text>
      </View>
    </TouchableOpacity>

  </View>
</Modal>
      </View>
    </ScrollView>
      
    )
  }

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'gold',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 20,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
    },
    txt: {
        fontSize: 16,
        textAlign: 'center',
        paddingHorizontal: 20,
        marginBottom: 20,
        fontFamily: 'Arial',
        fontWeight: 'bold',
    },
    card: {
        backgroundColor: '#a14141',
        borderRadius: 8,
        padding: 20,
        marginBottom: 10,
        width: '60%',
        alignSelf: 'center',
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
   
})