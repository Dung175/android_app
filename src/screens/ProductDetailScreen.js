import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ChevronLeft, Star, Clock, ShoppingCart } from 'lucide-react-native';
import { useCart } from '../context/CartContext';

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: product.image }} style={styles.image} />
        
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{product.price.toLocaleString('vi-VN')}đ</Text>
          </View>

          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Star size={16} color="#FFD700" fill="#FFD700" />
              <Text style={styles.statText}>4.8 (120+ đánh giá)</Text>
            </View>
            <View style={styles.statItem}>
              <Clock size={16} color="#666" />
              <Text style={styles.statText}>15-20 phút</Text>
            </View>
          </View>

          <Text style={styles.descriptionTitle}>Mô tả</Text>
          <Text style={styles.description}>
            Thưởng thức hương vị tuyệt vời của {product.name.toLowerCase()} với nguyên liệu tươi ngon nhất, 
            được chế biến bởi các đầu bếp hàng đầu. Một sự lựa chọn hoàn hảo cho bữa ăn của bạn.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.cartButton} 
          onPress={() => {
            addToCart(product);
            navigation.navigate('Cart');
          }}
        >
          <ShoppingCart color="#fff" size={24} style={styles.cartIcon} />
          <Text style={styles.cartButtonText}>Thêm vào giỏ hàng</Text>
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
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF6347',
  },
  stats: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  statText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  cartButton: {
    backgroundColor: '#FF6347',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
  },
  cartIcon: {
    marginRight: 10,
  },
  cartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProductDetailScreen;
