import { useState } from 'react'
import { View, Image, TouchableOpacity, Text, StyleSheet, Alert, TextInput, ScrollView } from 'react-native'
import * as ImagePicker from 'expo-image-picker'

const EscolherFoto = () => {
  const [fotos, setFotos] = useState<string[]>([])
  const [fotoSelecionada, setFotoSelecionada] = useState(0)
  const [legenda, setLegenda] = useState('')

  const escolherDaGaleria = async () => {

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      allowsMultipleSelection: true,
      selectionLimit: 10,
      quality: 0.8,
    })

    if (!resultado.canceled) {
      const novasFotos = resultado.assets.map(item => item.uri)

      setFotos(novasFotos)
      setFotoSelecionada(0)
    }
  }

  const tirarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()

    if (status !== 'granted') {
      Alert.alert('Precisamos da permissao da camera')
      return
    }

    const resultado = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    })

    if (!resultado.canceled) {
      const novaFoto = resultado.assets[0].uri

      setFotos([...fotos, novaFoto])
      setFotoSelecionada(fotos.length)
    }
  }


  const compartilhar = () => {

    Alert.alert(
      'Publicação feita',
      'Sua publicação foi compartilhada com sucesso'
    )

    setFotos([])
    setLegenda('')
    setFotoSelecionada(0)
  }

  return (
    <View style={styles.container}>
      <View style={styles.areaFoto}>
        {fotos.length > 0 ? (
          <Image
            source={{ uri: fotos[fotoSelecionada] }}
            style={styles.fotoPrincipal}
          />):(
          <View style={styles.semFoto}>
            <Text style={styles.textoSemFoto}>
              Escolha uma foto para publicar</Text>
          </View>
        )}

      </View>

      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botao}onPress={escolherDaGaleria}>
          <Text style={styles.botaoTexto}>Galeria</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={tirarFoto}>
          <Text style={styles.botaoTexto}>Câmera</Text>
        </TouchableOpacity>
      </View>


{fotos.length > 0 && (
  <View style={styles.areaMiniaturas}>

    <Text style={styles.subtitulo}>
      Fotos selecionadas ({fotos.length})
    </Text>

    <ScrollView horizontal showsHorizontalScrollIndicator={false}>

      {fotos.map((foto, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => setFotoSelecionada(index)}
        >
          <Image
            source={{ uri: foto }}
            style={[
              styles.miniatura,
              fotoSelecionada === index && styles.miniaturaSelecionada
            ]}
          />
        </TouchableOpacity>
      ))}

    </ScrollView>

  </View>
)}

      <View style={styles.areaLegenda}>
        <Text style={styles.subtitulo}>Escreva uma legenda</Text>

        <TextInput
          style={styles.inputLegenda}
          placeholder="Escreva uma legend"
          placeholderTextColor="#999"
          value={legenda}
          onChangeText={setLegenda}
        />
      </View>

      <TouchableOpacity
        style={styles.botaoPublicar}
        onPress={compartilhar}
      >
        <Text style={styles.textoPublicar}>Compartilhar publicação</Text>
      </TouchableOpacity>

    </View>
  )
}

export default EscolherFoto

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  areaFoto: {
    width: '100%',
    height: 280,
    backgroundColor: '#f3f3f3',
  },

  fotoPrincipal: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  semFoto: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoSemFoto: {
    marginTop: 10,
    color: '#777',
    fontSize: 14,
  },

  botoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    padding: 15,
  },

  botao: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },

  botaoTexto: {
    fontWeight: 'bold',
    color: '#222',
  },

  areaMiniaturas: {
    paddingHorizontal: 15,
    marginTop: 5,
  },

  subtitulo: {
    fontSize: 15,
    marginBottom: 10,
    color: '#222',
  },

  miniatura: {
    width: 65,
    height: 65,
    borderRadius: 5,
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },

  miniaturaSelecionada: {
    borderColor: '#0095f6',
  },

  areaLegenda: {
    padding: 15,
    marginTop: 10,
  },

  inputLegenda: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    height: 85,
    textAlignVertical: 'top',
    fontSize: 14,
    color: '#222',
  },

  botaoPublicar: {
    backgroundColor: '#0095f6',
    marginHorizontal: 15,
    marginTop: 5,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  textoPublicar: {
    color: '#fff',
    fontSize: 15,
  },

})
