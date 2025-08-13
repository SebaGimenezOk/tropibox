// src/screens/RadioScreen.js
import React, { useState, useRef, useEffect } from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity, Animated, ImageBackground } from 'react-native';
import Video from 'react-native-video';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import Slider from '@react-native-community/slider';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RadioScreen() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(8000);
  const [sliderValue, setSliderValue] = useState(0);

  const leftVuMeter = useRef(new Animated.Value(0)).current;
  const rightVuMeter = useRef(new Animated.Value(0)).current;
  const [volume, setVolume] = useState(1);
  const videoRef = useRef(null);

  const streamUrl = 'https://radiostreamingserver.com.ar/proxy/tropibox/stream?type=.mp3';

  useEffect(() => {
    const interval = setInterval(() => {
      const min = 40;
      const max = 70;

      Animated.spring(leftVuMeter, {
        toValue: min + Math.random() * (max - min),
        friction: 5,
        tension: 40,
        useNativeDriver: false,
      }).start();

      Animated.spring(rightVuMeter, {
        toValue: min + Math.random() * (max - min),
        friction: 5,
        tension: 40,
        useNativeDriver: false,
      }).start();
    }, 200);

    return () => clearInterval(interval);
  }, [leftVuMeter, rightVuMeter]);

  const onProgress = (data) => {
    setPosition(data.currentTime);
    setSliderValue(data.currentTime);
  };

  const onLoad = (data) => {
    setDuration(data.duration);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
  };

  return (
    <ImageBackground
      source={require('../../assets/fondoprueba1.png')}
      style={styles.backgroundImage}
      resizeMode='cover'
    >
      <View style={styles.overlay} />
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>

          {/* Audio Info */}
          <View style={styles.header}>
            <Text style={styles.audioInfo}>STREAMING LIVE</Text>
            <Text style={styles.audioQuality}>WAV  192kHz  /  24bit</Text>
          </View>

          {/* Vumetros con aguja */}
          <View style={styles.vuMetersContainer}>
            {/* Vumetro Izquierdo */}
            <View style={styles.vuMeterNeedle}>
              <Image source={require('../../assets/vumeter.png')} style={styles.vuBackground} />
              <Animated.Image
                source={require('../../assets/aguja.png')}
                style={[
                  styles.vuNeedle,
                  {
                    transform: [
                      { translateY: 20 },
                      {
                        rotate: leftVuMeter.interpolate({
                          inputRange: [10, 100],
                          outputRange: ['-40deg', '60deg'],
                        }),
                      },
                      { translateY: -20 }
                    ],
                  },
                ]}
              />
            </View>

            {/* Vumetro Derecho */}
            <View style={styles.vuMeterNeedle}>
              <Image source={require('../../assets/vumeter.png')} style={styles.vuBackground} />
              <Animated.Image
                source={require('../../assets/aguja.png')}
                style={[
                  styles.vuNeedle,
                  {
                    transform: [
                      { translateY: 20 },
                      {
                        rotate: rightVuMeter.interpolate({
                          inputRange: [10, 100],
                          outputRange: ['-20deg', '60deg'],
                        }),
                      },
                      { translateY: -20 }
                    ],
                  },
                ]}
              />
            </View>
          </View>

          {/* Slider Volumen */}
          <View style={styles.sliderContainer}>
            <Text style={styles.timeText}>Vol</Text>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={1}
              value={volume}
              minimumTrackTintColor="#F95738"
              maximumTrackTintColor="#555"
              onValueChange={(val) => {
                setVolume(val);
                if (videoRef.current) {
                  videoRef.current.setNativeProps({ volume: val });
                }
              }}
            />
            <Text style={styles.timeText}>{Math.round(volume * 100)}%</Text>
          </View>


          <Text style={styles.radioName}>Tropibox Radio</Text>
          {/* Textos info radio */}

          {/* Controles */}
          <View style={styles.controls}>
            <TouchableOpacity>
              <FontAwesome name="backward" size={45} color="#F95738" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlButtonCenter} onPress={togglePlayPause}>
              <FontAwesome name={isPlaying ? 'pause-circle' : 'play-circle'} size={90} color="#F95738" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlButton}>
              <FontAwesome name="forward" size={45} color="#F95738" />
            </TouchableOpacity>
          </View>
          <Text style={styles.playbackTime}>reproduciendo: {formatTime(position)}</Text>
          <View style={styles.infoTexts}>
            <Text style={styles.songTitle}>titulo tema</Text>
            <Text style={styles.artistName}>titulo artista</Text>
          </View>

          {/* Reproductor invisible */}
          <Video
            source={{ uri: streamUrl }}
            paused={!isPlaying}
            volume={volume}
            audioOnly
            onProgress={onProgress}
            onLoad={onLoad}
            automaticallyWaitsToMinimizeStalling={false}
            playWhenInactive={true}
            playInBackground={true}
            ignoreSilentSwitch="ignore"
            onError={(e) => console.log('Video error', e)}
            style={{ height: 0, width: 0 }}
          />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 2,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop:20,
  },
  audioInfo: {
    color: '#F95738',
    fontSize: 22,
    fontWeight: 'bold',
   
  },
  audioQuality: {
    color: '#ccc',
    fontSize: 18, 
  },
  vuMetersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 50,
    marginTop: 60,
  },
  vuMeter: {
    width: 40,
    height: 100,
    backgroundColor: '#222',
    borderRadius: 8,
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'hidden',
  },
  vuLevel: {
    width: '100%',
    backgroundColor: '#f08a5d',
  },
  vuLabel: {
    color: '#f08a5d',
    marginTop: 6,
    fontWeight: 'bold',
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  slider: {
    flex: 1,
    marginHorizontal: 20,
  },
  timeText: {
    color: '#ccc',
    fontSize: 12,
    width: 50,
    textAlign: 'center',
  },
  infoTexts: {
    alignItems: 'center',
    marginBottom: 44,
    
  },
  radioName: {
    color: '#F95738',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
    marginTop:30,
    alignSelf:'center',
  },
  songTitle: {
    color: '#F95738',
    fontSize: 18,
    marginBottom: 5,
  },
  artistName: {
    color: '#F95738',
    fontSize: 16,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  controlButton: {
    marginHorizontal: 5,
  },
  controlButtonCenter: {
    marginHorizontal: 45,
  },
  vuMeterNeedle: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  vuBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  vuNeedle: {
    position: 'absolute',
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
    transformOrigin: 'bottom center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
    alignSelf: 'center',
  },
  playbackTime: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 24,
    textAlign: 'center',
    marginTop: 30,
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    flex: 1,

  },
  content: {
    flex: 1,
    zIndex: 2,
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 1,
  },
});
