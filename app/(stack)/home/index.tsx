import CustomButton from '@/components/shared/CustomButton'
import { Link, router } from 'expo-router'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <View className="px-10">
        {/* Título */}
        <Text className='mb-5 text-3xl font-WorkSans-Black'>Pantalla Principal:</Text>

        {/* Botones */}
        <CustomButton
          className='mb-10'
          onPress={()=> router.push('/products')}
        >
          Productos
        </CustomButton>

        <CustomButton
          className='mb-10'
          color='secundary'
          onPress={()=> router.push('/profile')}
        >
          Perfil
        </CustomButton>

        <CustomButton
          className='mb-10'
          color='tertiary'
          onPress={()=> router.push('/settings')}
        >
          Configuración
        </CustomButton>

        <Link href='/products' asChild>
          <CustomButton variant='text-only' className='mb-10'>Productos</CustomButton>
        </Link>

        {/* Enlaces */}
        {/* <Link className='mb-4 rounded-3xl bg-primary px-5 py-3 shadow-lg shadow-primary/25' href='./products'>
          <Text className='text-center text-white text-base font-WorkSans-Medium'>Productos</Text>
        </Link>
        <Link className='mb-4 rounded-3xl bg-secundary px-5 py-3 shadow-lg shadow-secundary/25' href='./profile'>
          <Text className='text-center text-white text-base font-WorkSans-Medium'>Perfil</Text>
        </Link>
        <Link className='mb-4 rounded-3xl bg-tertiary px-5 py-3 shadow-lg shadow-tertiary/25' href='./settings'>
          <Text className='text-center text-white text-base font-WorkSans-Medium'>Configuración</Text>
        </Link> */}
      </View>
    </SafeAreaView>
  )
}

export default HomeScreen;
