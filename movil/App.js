
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Image
} from 'react-native';

export default function App() {
  const [tourSeleccionado, setTourSeleccionado] = useState(null);
  const [personas, setPersonas] = useState('');
  const [resultado, setResultado] = useState(null);

  const tours = [
    { id: 1, nombre: 'Islas Uros', precio: 40 },
    { id: 2, nombre: 'Isla Taquile', precio: 90 },
    { id: 3, nombre: 'Isla Amantaní', precio: 150 }
  ];

  const cotizar = () => {
    const cantidad = Number(personas);

    if (!tourSeleccionado) {
      Alert.alert('Atención', 'Selecciona un tour.');
      return;
    }

    if (
      personas.trim() === '' ||
      !Number.isInteger(cantidad) ||
      cantidad < 1 ||
      cantidad > 20
    ) {
      Alert.alert('Atención', 'Ingresa entre 1 y 20 personas.');
      return;
    }

    const subtotal = tourSeleccionado.precio * cantidad;
    const descuento = cantidad >= 5 ? subtotal * 0.10 : 0;
    const total = subtotal - descuento;

    const cotizacion = {
      nombre: tourSeleccionado.nombre,
      cantidad,
      subtotal,
      descuento,
      total
    };

    setResultado(cotizacion);

    Alert.alert(
      'Cotización de viaje',
      `Tour: ${cotizacion.nombre}\n` +
      `Personas: ${cantidad}\n` +
      `Subtotal: S/ ${subtotal.toFixed(2)}\n` +
      `Descuento: S/ ${descuento.toFixed(2)}\n` +
      `TOTAL: S/ ${total.toFixed(2)}`
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Image
        source={require('./assets/lago-titicaca.jpg')}
        style={styles.portada}
      />

      <Text style={styles.titulo}>TITICACA TOURS</Text>

      <Text style={styles.subtitulo}>
        Descubre la magia del lago Titicaca
      </Text>

      <View style={styles.encabezado}>
        <Text style={styles.seccion}>Nuestros destinos</Text>
        <Text style={styles.descripcion}>
          Selecciona el destino de tu próxima aventura.
        </Text>
      </View>

      {tours.map((tour) => (
        <TouchableOpacity
          key={tour.id}
          style={[
            styles.tarjeta,
            tourSeleccionado?.id === tour.id && styles.seleccionado
          ]}
          onPress={() => {
            setTourSeleccionado(tour);
            setResultado(null);
          }}
        >
          <Text style={styles.nombreTour}>{tour.nombre}</Text>
          <Text style={styles.precio}>
            S/ {tour.precio.toFixed(2)} por persona
          </Text>
          {tourSeleccionado?.id === tour.id && (
            <Text style={styles.etiqueta}>Destino seleccionado</Text>
          )}
        </TouchableOpacity>
      ))}

      <Text style={styles.seccion}>Número de personas</Text>

      <TextInput
        style={styles.input}
        placeholder="Ingresa la cantidad"
        keyboardType="numeric"
        value={personas}
        onChangeText={(valor) => {
          setPersonas(valor);
          setResultado(null);
        }}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={cotizar}
      >
        <Text style={styles.textoBoton}>COTIZAR VIAJE</Text>
      </TouchableOpacity>

      {resultado && (
        <View style={styles.resultado}>
          <Text style={styles.tituloResultado}>
            Resumen de cotización
          </Text>

          <Text style={styles.detalle}>Destino: {resultado.nombre}</Text>
          <Text style={styles.detalle}>
            Personas: {resultado.cantidad}
          </Text>
          <Text style={styles.detalle}>
            Subtotal: S/ {resultado.subtotal.toFixed(2)}
          </Text>
          <Text style={styles.detalle}>
            Descuento: S/ {resultado.descuento.toFixed(2)}
          </Text>

          <View style={styles.linea} />

          <Text style={styles.total}>
            Total: S/ {resultado.total.toFixed(2)}
          </Text>
        </View>
      )}

      <Text style={styles.nota}>
        Vive una experiencia inolvidable en el lago Titicaca.
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F1F5F9',
    padding: 20
  },

  portada: {
    width: '100%',
    height: 190,
    borderRadius: 16,
    marginBottom: 20
  },

  titulo: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#0369A1',
    textAlign: 'center',
    marginBottom: 8
  },

  subtitulo: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 25
  },

  encabezado: {
    marginBottom: 10
  },

  descripcion: {
    color: '#64748B',
    marginBottom: 10
  },

  seccion: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
    marginTop: 15
  },

  tarjeta: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0'
  },

  seleccionado: {
    borderColor: '#0284C7',
    backgroundColor: '#E0F2FE'
  },

  nombreTour: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  precio: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5
  },

  etiqueta: {
    color: '#0369A1',
    fontWeight: 'bold',
    marginTop: 8
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 15,
    fontSize: 17
  },

  boton: {
    backgroundColor: '#0284C7',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25
  },

  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },

  resultado: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#BAE6FD'
  },

  tituloResultado: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#0369A1',
    marginBottom: 15
  },

  detalle: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 9
  },

  linea: {
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    marginVertical: 12
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0369A1'
  },

  nota: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
    marginBottom: 20,
    fontStyle: 'italic'
  }
});
