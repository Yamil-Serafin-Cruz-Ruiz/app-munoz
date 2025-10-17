import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  TextInput,
} from 'react-native';
import {
  ShieldCheckIcon,
  UserIcon,
  PencilIcon,
  TrashIcon,
  PlusCircleIcon,
  CheckIcon,
  XMarkIcon,
  LockClosedIcon,
  CheckCircleIcon,
} from 'react-native-heroicons/outline';
import Header from '../components/Header';
import NavigationBar from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const AdminUsers = () => {
  const { theme } = useTheme();
  
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  
  // Estados del formulario de edición
  const [editNombre, setEditNombre] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editRol, setEditRol] = useState('admin');
  const [showRolDropdown, setShowRolDropdown] = useState(false);
  const [isVerificado, setIsVerificado] = useState(false);
  const [isBloqueado, setIsBloqueado] = useState(false);

  const usuariosEjemplo = [
    {
      id: '1',
      nombre: 'Yamil Serafin Cruz Ruiz',
      email: 'yamilcruz03@gmail.com',
      rol: 'admin',
      verificado: true,
      activo: true,
    },
    {
      id: '2',
      nombre: 'Yamil Serafin Cruz Ruiz',
      email: 'yamilcruz03@gmail.com',
      rol: 'admin',
      verificado: true,
      activo: true,
    },
  ];

  const handleEditarUsuario = (usuario) => {
    setSelectedUser(usuario);
    setEditNombre(usuario.nombre);
    setEditEmail(usuario.email);
    setEditRol(usuario.rol);
    setIsVerificado(usuario.verificado);
    setIsBloqueado(!usuario.activo);
    setEditModalVisible(true);
  };

  const handleEliminarUsuario = (usuario) => {
    setSelectedUser(usuario);
    setDeleteModalVisible(true);
  };

  const handleConfirmarEdicion = () => {
    console.log('Actualizar usuario:', {
      id: selectedUser.id,
      nombre: editNombre,
      email: editEmail,
      rol: editRol,
      verificado: isVerificado,
      activo: !isBloqueado,
    });
    setEditModalVisible(false);
    setSelectedUser(null);
  };

  const handleConfirmarEliminacion = () => {
    console.log('Eliminar usuario:', selectedUser.id);
    setDeleteModalVisible(false);
    setSelectedUser(null);
  };

  const handleCancelar = () => {
    setEditModalVisible(false);
    setDeleteModalVisible(false);
    setSelectedUser(null);
    setShowRolDropdown(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Header userName="Jose Batafat" />

      <ScrollView style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          Panel de Administración
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Gestiona todos los usuarios del sistema
        </Text>

        {/* Card de Listado de Usuarios */}
        <View style={styles.listCard}>
          <View style={styles.listHeader}>
            <ShieldCheckIcon size={24} color="#fff" />
            <Text style={styles.listHeaderText}>Listado de Usuarios</Text>
          </View>

          <View style={[styles.listContent, { backgroundColor: theme.cardBackground }]}>
            {usuariosEjemplo.map((usuario) => (
              <View
                key={usuario.id}
                style={[styles.userCard, { backgroundColor: theme.background }]}
              >
                <View style={styles.userInfo}>
                  <View style={styles.avatarContainer}>
                    <UserIcon size={32} color="#fff" />
                  </View>

                  <View style={styles.userDetails}>
                    <View style={styles.userHeader}>
                      <Text style={[styles.userName, { color: theme.text }]}>
                        {usuario.nombre}
                      </Text>
                      <View style={styles.actions}>
                        <Text style={[styles.actionsLabel, { color: theme.textSecondary }]}>
                          Acciones
                        </Text>
                        <TouchableOpacity
                          style={styles.editIconButton}
                          onPress={() => handleEditarUsuario(usuario)}
                        >
                          <PencilIcon size={20} color="#8b5cf6" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.deleteIconButton}
                          onPress={() => handleEliminarUsuario(usuario)}
                        >
                          <TrashIcon size={20} color="#ef4444" />
                        </TouchableOpacity>
                      </View>
                    </View>

                    <Text style={[styles.userEmail, { color: theme.textSecondary }]}>
                      {usuario.email}
                    </Text>

                    <View style={styles.userMeta}>
                      <View style={styles.metaRow}>
                        <Text style={[styles.metaLabel, { color: theme.text }]}>
                          Rol
                        </Text>
                        <View style={styles.rolBadge}>
                          <Text style={styles.rolText}>{usuario.rol}</Text>
                        </View>
                      </View>

                      <View style={styles.metaRow}>
                        <Text style={[styles.metaLabel, { color: theme.text }]}>
                          Estado
                        </Text>
                        <View style={styles.statusBadges}>
                          {usuario.verificado && (
                            <View style={styles.verificadoBadge}>
                              <CheckIcon size={14} color="#fff" />
                              <Text style={styles.badgeText}>Verificado</Text>
                            </View>
                          )}
                          {usuario.activo && (
                            <View style={styles.activoBadge}>
                              <LockClosedIcon size={14} color="#fff" />
                              <Text style={styles.badgeText}>Activo</Text>
                            </View>
                          )}
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Botón Nuevo Usuario */}
        <TouchableOpacity style={styles.newUserButton}>
          <PlusCircleIcon size={24} color="#fff" />
          <Text style={styles.newUserButtonText}>Nuevo Usuario</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal de Edición */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={editModalVisible}
        onRequestClose={handleCancelar}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Editar Usuario
              </Text>
              <TouchableOpacity onPress={handleCancelar}>
                <XMarkIcon size={28} color={theme.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll}>
              <View style={styles.inputGroup}>
                <Text style={[styles.label, { color: theme.text }]}>
                  Nombre de Usuario
                </Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Ingresa el nombre"
                  placeholderTextColor={theme.textSecondary}
                  value={editNombre}
                  onChangeText={setEditNombre}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.label, { color: theme.text }]}>Email</Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.cardBackground,
                    color: theme.text,
                    borderColor: '#2d8659',
                  }]}
                  placeholder="Ingresa el email"
                  placeholderTextColor={theme.textSecondary}
                  value={editEmail}
                  onChangeText={setEditEmail}
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.label, { color: theme.text }]}>Rol</Text>
                <TouchableOpacity
                  style={[styles.input, styles.selectInput, { 
                    backgroundColor: theme.cardBackground,
                    borderColor: '#2d8659',
                  }]}
                  onPress={() => setShowRolDropdown(!showRolDropdown)}
                >
                  <Text style={[styles.selectText, { color: theme.text }]}>
                    {editRol === 'admin' ? 'Admin' : 'Normal'}
                  </Text>
                  <Text style={styles.dropdownIcon}>▼</Text>
                </TouchableOpacity>

                {showRolDropdown && (
                  <View style={[styles.dropdown, { backgroundColor: theme.cardBackground }]}>
                    <TouchableOpacity
                      style={styles.dropdownItem}
                      onPress={() => {
                        setEditRol('admin');
                        setShowRolDropdown(false);
                      }}
                    >
                      <Text style={[styles.dropdownText, { color: theme.text }]}>
                        Admin
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.dropdownItem}
                      onPress={() => {
                        setEditRol('normal');
                        setShowRolDropdown(false);
                      }}
                    >
                      <Text style={[styles.dropdownText, { color: theme.text }]}>
                        Normal
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.label, { color: theme.text }]}>Estado</Text>
                
                <TouchableOpacity
                  style={styles.checkboxRow}
                  onPress={() => setIsVerificado(!isVerificado)}
                >
                  <View style={[
                    styles.checkbox,
                    isVerificado && styles.checkboxChecked,
                  ]}>
                    {isVerificado && <CheckIcon size={16} color="#fff" />}
                  </View>
                  <Text style={[styles.checkboxLabel, { color: theme.text }]}>
                    Verificado
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.checkboxRow}
                  onPress={() => setIsBloqueado(!isBloqueado)}
                >
                  <View style={[
                    styles.checkbox,
                    isBloqueado && styles.checkboxChecked,
                  ]}>
                    {isBloqueado && <CheckIcon size={16} color="#fff" />}
                  </View>
                  <Text style={[styles.checkboxLabel, { color: theme.text }]}>
                    Bloqueado
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelar}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.updateButton}
                  onPress={handleConfirmarEdicion}
                >
                  <Text style={styles.updateButtonText}>Actualizar Usuario</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Modal de Confirmación de Eliminación */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={deleteModalVisible}
        onRequestClose={handleCancelar}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.deleteModalContent, { backgroundColor: theme.background }]}>
            <View style={styles.deleteIconContainer}>
              <TrashIcon size={48} color="#ef4444" />
            </View>

            <Text style={[styles.deleteTitle, { color: theme.text }]}>
              Eliminar Usuario
            </Text>
            <Text style={[styles.deleteMessage, { color: theme.textSecondary }]}>
              ¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer.
            </Text>

            <View style={styles.deleteButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancelar}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleConfirmarEliminacion}
              >
                <Text style={styles.deleteButtonText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
        <NavigationBar activeTab="Usuarios" />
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
  listCard: {
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4b5563',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 10,
  },
  listHeaderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 12,
    gap: 12,
  },
  userCard: {
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userInfo: {
    flexDirection: 'row',
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  userName: {
    fontSize: 15,
    fontWeight: 'bold',
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionsLabel: {
    fontSize: 11,
  },
  editIconButton: {
    padding: 4,
  },
  deleteIconButton: {
    padding: 4,
  },
  userEmail: {
    fontSize: 13,
    marginBottom: 12,
  },
  userMeta: {
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaLabel: {
    fontSize: 13,
    fontWeight: '600',
    width: 50,
  },
  rolBadge: {
    backgroundColor: '#9ca3af',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rolText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  statusBadges: {
    flexDirection: 'row',
    gap: 6,
  },
  verificadoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22c55e',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  activoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22c55e',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  newUserButton: {
    flexDirection: 'row',
    backgroundColor: '#22c55e',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    gap: 10,
    marginBottom: 30,
  },
  newUserButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Estilos del Modal de Edición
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
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 14,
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
  dropdown: {
    marginTop: 8,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2d8659',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  dropdownText: {
    fontSize: 14,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#2d8659',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#2d8659',
  },
  checkboxLabel: {
    fontSize: 14,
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
  // Estilos del Modal de Eliminación
  deleteModalContent: {
    width: '85%',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  deleteIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  deleteTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  deleteMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  deleteButtons: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#ef4444',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AdminUsers;