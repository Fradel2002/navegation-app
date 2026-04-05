import { View, Text } from 'react-native'
import React from 'react'
import { Redirect, useLocalSearchParams } from 'expo-router'
import { products } from '@/store/products.store';

const ProductScreen = () => {

    const { id } = useLocalSearchParams();

    const product = products.find(p => p.id == id);

    if (!product) return <Redirect href='/' />



    return (
        <View className='mt-10'>
            <Text className='text-2xl font-WorkSans-Black'>{product.title}</Text>
            <Text className=''>{product.description}</Text>
            <Text className='text-2xl font-WorkSans-Black'>{product.price}</Text>
        </View>
    )
}

export default ProductScreen