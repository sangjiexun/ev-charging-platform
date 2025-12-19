import { View, Map } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'

export default function Index() {
  useLoad(() => {
    console.log('Page loaded.')
  })

  const markers = [{
    id: 1,
    latitude: 39.915,
    longitude: 116.404,
    title: 'Charging Station A',
    iconPath: '/assets/marker.png',
    width: 30,
    height: 30
  }];

  return (
    <View className='index' style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Map
        id="map"
        longitude={116.404}
        latitude={39.915}
        scale={14}
        markers={markers}
        style={{ width: '100%', flex: 1 }}
        show-location
      />
      <View style={{ padding: '20px', background: '#111', color: '#fff' }}>
        <View style={{ color: '#00ff00', fontSize: '18px', marginBottom: '10px' }}>Nearest Station</View>
        <View>Station A - 0.5km</View>
        <View style={{ color: '#888' }}>5 Fast • 2 Slow</View>
      </View>
    </View>
  )
}
