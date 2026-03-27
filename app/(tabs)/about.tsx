import {Text, View, StyleSheet, TextInput} from 'react-native';
import { useState, useRef } from 'react';
import Button from '@/components/Button';



export default function AboutScreen(){


// logique chronometre  
    const [time, setTime] = useState(0)
    const [running, setRunning] = useState(false)
    const intervalRef = useRef<number | null>(null)
    const startTimeRef = useRef(0)

// Logique calcul energie

    const [tension, setTension] = useState(0)
    const [intensity, setIntensity] = useState(0)
    const [length, setLength] = useState(0)
    const [energy, setEnergy] = useState(0)



    const startStopWatch = () =>{

        startTimeRef.current = Date.now() - time * 1000;

        intervalRef.current = setInterval(()=> {
            setTime((Date.now() - startTimeRef.current) / 1000 )
        }, 16)

        

        setRunning(true)
    }

    const pauseStopWatch = () => {
        clearInterval(intervalRef.current)

        setRunning(false)
    }

    const resetWatch = () => {
        setTime(0)
    }

    const calculEnergie = () => {
        setEnergy(((tension * intensity * time) / length) )
    }




    return(
        <View style={styles.container}>
            <Text style={styles.text}>Chronometre {time} s </Text>

            {/* condition affichage */}
            {running ? (
                <Button onPress={pauseStopWatch} label='stop'></Button>

            ): (
                
                <Button label='start' onPress= {startStopWatch}></Button>
            )}


            <Button label='reset' onPress={resetWatch}></Button>

            <TextInput style={styles.textInput} placeholder='Tension' onChangeText={setTension}></TextInput>
            <Text>tension : {tension} V</Text>
            <TextInput style={styles.textInput} placeholder='Intensity' onChangeText={setIntensity}></TextInput>
            <Text>Intensity : {intensity} A</Text>
            <TextInput style={styles.textInput} placeholder='Length (cm)' onChangeText={setLength}></TextInput>
            <Text>Length : {length} cm</Text>

            <Button label='calculer' onPress={calculEnergie}></Button>
            <Text>Résultat = {energy.toFixed(2)} J/cm</Text>
        </View>
    )

}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
    },
    text:{
        color:'purple'
    },
    textInput :{
        height: 40,

    }
})