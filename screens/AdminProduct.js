import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Modal,
} from 'react-native';
import {
  TagIcon,
  HashtagIcon,
  CurrencyDollarIcon,
  CubeIcon,
  StarIcon,
  ReceiptPercentIcon,
  Squares2X2Icon,
  Bars3Icon,
  PlusCircleIcon,
  ListBulletIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';
import Header from '../components/Header';
import NavigationBar from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const AdminProduct = () => {
  const { theme } = useTheme();
  const [activeView, setActiveView] = useState('agregar');
  
  // Estados del formulario de agregar
  const [nombre, setNombre] = useState('');
  const [codigo, setCodigo] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [marca, setMarca] = useState('');
  const [descuento, setDescuento] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // Estados del modal de edición
  const [modalVisible, setModalVisible] = useState(false);
  const [productoEditando, setProductoEditando] = useState(null);
  const [editNombre, setEditNombre] = useState('');
  const [editCodigo, setEditCodigo] = useState('');
  const [editPrecio, setEditPrecio] = useState('');
  const [editStock, setEditStock] = useState('');
  const [editMarca, setEditMarca] = useState('');
  const [editDescuento, setEditDescuento] = useState('');
  const [editCategoria, setEditCategoria] = useState('');
  const [editDescripcion, setEditDescripcion] = useState('');

  const productosEjemplo = [
    {
      id: '1',
      nombre: 'Aceite LTH',
      codigo: 'ACE-001',
      descripcion: 'Aceite para motor LTH de alta calidad...',
      precio: '314.91',
      stock: 200,
      marca: 'LTH',
      descuento: '10',
      categoria: 'Lubricantes',
    },
    {
      id: '2',
      nombre: 'Aceite LTH',
      codigo: 'ACE-002',
      descripcion: 'Aceite para motor LTH de alta calidad...',
      precio: '314.91',
      stock: 200,
      marca: 'LTH',
      descuento: '5',
      categoria: 'Lubricantes',
    },
    {
      id: '3',
      nombre: 'Aceite LTH',
      codigo: 'ACE-003',
      descripcion: 'Aceite para motor LTH de alta calidad...',
      precio: '314.91',
      stock: 200,
      marca: 'LTH',
      descuento: '0',
      categoria: 'Lubricantes',
    },
    {
      id: '4',
      nombre: 'Aceite LTH',
      codigo: 'ACE-004',
      descripcion: 'Aceite para motor LTH de alta calidad...',
      precio: '314.91',
      stock: 200,
      marca: 'LTH',
      descuento: '15',
      categoria: 'Lubricantes',
    },
    {
      id: '5',
      nombre: 'Aceite LTH',
      codigo: 'ACE-005',
      descripcion: 'Aceite para motor LTH de alta calidad...',
      precio: '314.91',
      stock: 200,
      marca: 'LTH',
      descuento: '0',
      categoria: 'Lubricantes',
    },
    {
      id: '6',
      nombre: 'Aceite LTH',
      codigo: 'ACE-006',
      descripcion: 'Aceite para motor LTH de alta calidad...',
      precio: '314.91',
      stock: 200,
      marca: 'LTH',
      descuento: '20',
      categoria: 'Lubricantes',
    },
  ];

  const handleCrearProducto = () => {
    console.log('Crear producto:', {
      nombre,
      codigo,
      precio,
      stock,
      marca,
      descuento,
      categoria,
      descripcion,
    });
  };

  const handleEditarProducto = (producto) => {
    setProductoEditando(producto);
    setEditNombre(producto.nombre);
    setEditCodigo(producto.codigo);
    setEditPrecio(producto.precio);
    setEditStock(producto.stock.toString());
    setEditMarca(producto.marca);
    setEditDescuento(producto.descuento);
    setEditCategoria(producto.categoria);
    setEditDescripcion(producto.descripcion);
    setModalVisible(true);
  };

  const handleCancelarEdicion = () => {
    setModalVisible(false);
    setProductoEditando(null);
  };

  const handleActualizarProducto = () => {
    console.log('Actualizar producto:', {
      id: productoEditando.id,
      nombre: editNombre,
      codigo: editCodigo,
      precio: editPrecio,
      stock: editStock,
      marca: editMarca,
      descuento: editDescuento,
      categoria: editCategoria,
      descripcion: editDescripcion,
    });
    setModalVisible(false);
    setProductoEditando(null);
  };

  const handleEliminarProducto = (id) => {
    console.log('Eliminar producto:', id);
  };

  const renderProductCard = ({ item }) => (
    <View style={[styles.productCard, { backgroundColor: theme.cardBackground }]}>
      <View style={styles.stockBadge}>
        <Text style={styles.stockText}>Stock: {item.stock}</Text>
      </View>

      <View style={styles.productImageContainer}>
        <View style={[styles.productImagePlaceholder, { backgroundColor: theme.cardContent }]}>
          <Text style={[styles.imagePlaceholderText, { color: theme.textSecondary }]}>
            Imagen
          </Text>
        </View>
      </View>

      <View style={styles.productInfo}>
        <Text style={[styles.productName, { color: theme.text }]}>
          {item.nombre}
        </Text>
        <Text style={[styles.productDescription, { color: theme.textSecondary }]} numberOfLines={2}>
          {item.descripcion}
        </Text>
        
        <Text style={[styles.productPrice, { color: theme.text }]}>
          ${item.precio}
        </Text>
        
        <Text style={[styles.productActions, { color: theme.textSecondary }]}>
          Acciones y ubicaciones
        </Text>
      </View>

      <View style={styles.cardButtons}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEditarProducto(item)}
        >
          <PencilIcon size={16} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleEliminarProducto(item.id)}
        >
          <TrashIcon size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Header userName="Jose Batafat" />

      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          Administración de Productos
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Gestiona el inventario de productos
        </Text>

        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              activeView === 'agregar' && styles.toggleButtonActive,
            ]}
            onPress={() => setActiveView('agregar')}
          >
            <PlusCircleIcon
              size={20}
              color={activeView === 'agregar' ? '#fff' : '#000'}
            />
            <Text
              style={[
                styles.toggleText,
                activeView === 'agregar' && styles.toggleTextActive,
              ]}
            >
              Agregar Producto
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              activeView === 'lista' && styles.toggleButtonActive,
            ]}
            onPress={() => setActiveView('lista')}
          >
            <ListBulletIcon
              size={20}
              color={activeView === 'lista' ? '#fff' : '#000'}
            />
            <Text
              style={[
                styles.toggleText,
                activeView === 'lista' && styles.toggleTextActive,
              ]}
            >
              Lista de Productos
            </Text>
          </TouchableOpacity>
        </View>

        {activeView === 'agregar' && (
          <ScrollView style={styles.scrollContent}>
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <TagIcon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>Nombre</Text>
                </View>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Ingresa el nombre del producto"
                  placeholderTextColor={theme.textSecondary}
                  value={nombre}
                  onChangeText={setNombre}
                />
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <HashtagIcon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>
                    Código de Pieza
                  </Text>
                </View>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Ingresa el Código de la pieza"
                  placeholderTextColor={theme.textSecondary}
                  value={codigo}
                  onChangeText={setCodigo}
                />
              </View>

              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <CurrencyDollarIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>Precio</Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="$ Ingresa el Precio"
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="numeric"
                    value={precio}
                    onChangeText={setPrecio}
                  />
                </View>

                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <CubeIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>Stock</Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="Ingresa Stock"
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="numeric"
                    value={stock}
                    onChangeText={setStock}
                  />
                </View>
              </View>

              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <StarIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>Marca</Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="Ingresa Marca"
                    placeholderTextColor={theme.textSecondary}
                    value={marca}
                    onChangeText={setMarca}
                  />
                </View>

                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <ReceiptPercentIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>
                      Descuento (%)
                    </Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="Cantidad en %"
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="numeric"
                    value={descuento}
                    onChangeText={setDescuento}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <Squares2X2Icon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>Categoría</Text>
                </View>
                <TouchableOpacity
                  style={[styles.input, styles.selectInput, { 
                    backgroundColor: theme.cardBackground,
                    borderColor: '#2d8659',
                  }]}
                >
                  <Text style={[styles.selectText, { color: theme.textSecondary }]}>
                    {categoria || 'Selecciona una categoría'}
                  </Text>
                  <Text style={styles.dropdownIcon}>▼</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <Bars3Icon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>
                    Descripción
                  </Text>
                </View>
                <TextInput
                  style={[styles.input, styles.textArea, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Agrega la descripción del producto"
                  placeholderTextColor={theme.textSecondary}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  value={descripcion}
                  onChangeText={setDescripcion}
                />
              </View>

              <TouchableOpacity
                style={styles.createButton}
                onPress={handleCrearProducto}
              >
                <PlusCircleIcon size={24} color="#fff" />
                <Text style={styles.createButtonText}>Crear Producto</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}

        {activeView === 'lista' && (
          <FlatList
            data={productosEjemplo}
            renderItem={renderProductCard}
            keyExtractor={(item) => item.id}
            numColumns={3}
            columnWrapperStyle={styles.productRow}
            contentContainerStyle={styles.productList}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* Modal de Edición */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCancelarEdicion}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Editar Producto
              </Text>
              <TouchableOpacity onPress={handleCancelarEdicion}>
                <XMarkIcon size={28} color={theme.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll}>
              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <TagIcon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>Nombre</Text>
                </View>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Ingresa el nombre del producto"
                  placeholderTextColor={theme.textSecondary}
                  value={editNombre}
                  onChangeText={setEditNombre}
                />
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <HashtagIcon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>
                    Código de Pieza
                  </Text>
                </View>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Ingresa el Código de la pieza"
                  placeholderTextColor={theme.textSecondary}
                  value={editCodigo}
                  onChangeText={setEditCodigo}
                />
              </View>

              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <CurrencyDollarIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>Precio</Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="$ Ingresa el Precio"
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="numeric"
                    value={editPrecio}
                    onChangeText={setEditPrecio}
                  />
                </View>

                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <CubeIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>Stock</Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="Ingresa Stock"
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="numeric"
                    value={editStock}
                    onChangeText={setEditStock}
                  />
                </View>
              </View>

              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <StarIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>Marca</Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="Ingresa Marca"
                    placeholderTextColor={theme.textSecondary}
                    value={editMarca}
                    onChangeText={setEditMarca}
                  />
                </View>

                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <View style={styles.labelContainer}>
                    <ReceiptPercentIcon size={20} color={theme.text} />
                    <Text style={[styles.label, { color: theme.text }]}>
                      Descuento (%)
                    </Text>
                  </View>
                  <TextInput
                    style={[styles.input, { 
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: '#2d8659',
                    }]}
                    placeholder="Cantidad en %"
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="numeric"
                    value={editDescuento}
                    onChangeText={setEditDescuento}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <Squares2X2Icon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>Categoría</Text>
                </View>
                <TouchableOpacity
                  style={[styles.input, styles.selectInput, { 
                    backgroundColor: theme.cardBackground,
                    borderColor: '#2d8659',
                  }]}
                >
                  <Text style={[styles.selectText, { color: theme.textSecondary }]}>
                    {editCategoria || 'Selecciona una categoría'}
                  </Text>
                  <Text style={styles.dropdownIcon}>▼</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelContainer}>
                  <Bars3Icon size={20} color={theme.text} />
                  <Text style={[styles.label, { color: theme.text }]}>
                    Descripción
                  </Text>
                </View>
                <TextInput
                  style={[styles.input, styles.textArea, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Agrega la descripción del producto"
                  placeholderTextColor={theme.textSecondary}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  value={editDescripcion}
                  onChangeText={setEditDescripcion}
                />
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelarEdicion}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.updateButton}
                  onPress={handleActualizarProducto}
                >
                  <Text style={styles.updateButtonText}>Actualizar Producto</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <NavigationBar activeTab="Productos" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContent: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    gap: 8,
  },
  toggleButtonActive: {
    backgroundColor: '#2d8659',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  toggleTextActive: {
    color: '#fff',
  },
  form: {
    paddingBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 2,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 14,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  halfWidth: {
    flex: 1,
  },
  selectInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectText: {
    fontSize: 14,
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#666',
  },
  textArea: {
    height: 100,
    paddingTop: 15,
    borderRadius: 15,
  },
  createButton: {
    flexDirection: 'row',
    backgroundColor: '#2d8659',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    alignSelf: 'center',
    gap: 10,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  productList: {
    paddingBottom: 20,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  productCard: {
    width: '31%',
    borderRadius: 12,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  stockBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#2d8659',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 1,
  },
  stockText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  productImageContainer: {
    width: '100%',
    aspectRatio: 1,
    marginBottom: 10,
  },
  productImagePlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderText: {
    fontSize: 12,
  },
  productInfo: {
    marginBottom: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 11,
    marginBottom: 8,
    lineHeight: 14,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productActions: {
    fontSize: 10,
    marginBottom: 10,
  },
  cardButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#dc2626',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  // Estilos del Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '85%',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalScroll: {
    flex: 1,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#6b7280',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  updateButton: {
    flex: 1,
    backgroundColor: '#2d8659',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AdminProduct;