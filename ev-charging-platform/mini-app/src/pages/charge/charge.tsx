import { View, Text, Button } from '@tarojs/components'
import './charge.scss'

export default function Charge() {
  return (
    <View className='charge-page' style={{ height: '100vh', background: '#000', color: '#fff', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <View style={{ marginTop: '50px', marginBottom: '50px', position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Ring Animation */}
        <View style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: '4px solid #333',
        }}></View>
        
        <View style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          borderTop: '4px solid #00ff00',
          borderRight: '4px solid transparent',
          animation: 'spin 2s linear infinite'
        }}></View>

        <Text style={{ fontSize: '40px', fontWeight: 'bold', color: '#00ff00' }}>85%</Text>
      </View>

      <View style={{ width: '100%', marginBottom: '20px' }}>
        <View style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <Text>Current</Text>
          <Text style={{ color: '#00ff00' }}>32.5 A</Text>
        </View>
        <View style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <Text>Voltage</Text>
          <Text style={{ color: '#00ff00' }}>380 V</Text>
        </View>
        <View style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <Text>Power</Text>
          <Text style={{ color: '#00ff00' }}>12.5 kW</Text>
        </View>
      </View>

      <View style={{ 
        width: '100%', 
        height: '60px', 
        background: 'linear-gradient(90deg, #000, #003300, #000)', 
        borderRadius: '8px', 
        marginTop: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Aurora Flow Effect simulation */}
        <View style={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(0,255,0,0.5), transparent)',
          animation: 'flow 2s infinite'
        }}></View>
        <Text style={{ zIndex: 1, fontWeight: 'bold' }}>Charging...</Text>
      </View>

      <Button style={{ marginTop: '50px', background: '#d32f2f', color: '#fff', width: '100%' }}>Stop Charging</Button>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes flow {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </View>
  )
}
