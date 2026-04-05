import { Link, Redirect } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
  return <Redirect href='./(stack)/home' />;
  // return (
  //   <SafeAreaView>
  //     <View className='mt-6 mx-2.5'>

  //       <Text className='text-5xl font-WorkSans-Black text-primary'>Hola Mundo</Text>

  //       <Text className='text-4xl font-WorkSans-Medium text-secundary'>Hola Mundo</Text>

  //       <Text className='text-3xl font-WorkSans-Light text-secundary-100'>Hola Mundo</Text>

  //       <Text className='text-2xl font-WorkSans-Light text-secundary-200'>Hola Mundo</Text>

  //       <Text className='text-xl font-WorkSans-Light text-tertiary'>Hola Mundo</Text>

  //       <Text className='text-1xl'>Hola Mundo</Text>

  //       <Link href='./products'>Go to Products!!</Link>

  //     </View>
  //   </SafeAreaView>
  // )
}

export default App
