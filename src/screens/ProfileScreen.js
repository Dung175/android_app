import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Settings, CreditCard, MapPin } from 'lucide-react-native';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: <User size={20} color="#666" />, label: 'Thông tin tài khoản' },
    { icon: <MapPin size={20} color="#666" />, label: 'Địa chỉ đã lưu' },
    { icon: <CreditCard size={20} color="#666" />, label: 'Phương thức thanh toán' },
    { icon: <Settings size={20} color="#666" />, label: 'Cài đặt' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <User size={60} color="#fff" />
        </View>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.menu}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              {item.icon}
              <Text style={styles.menuLabel}>{item.label}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={logout}>
          <View style={styles.menuItemLeft}>
            <LogOut size={20} color="#FF6347" />
            <Text style={[styles.menuLabel, styles.logoutLabel]}>Đăng xuất</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#FF6347',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  email: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  menu: {
    padding: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuLabel: {
    fontSize: 16,
    marginLeft: 15,
    color: '#333',
  },
  logoutItem: {
    borderBottomWidth: 0,
    marginTop: 20,
  },
  logoutLabel: {
    color: '#FF6347',
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
