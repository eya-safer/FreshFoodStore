import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import ProfileScreen from '../pages/profileScreen';
import PanierScreen from '../pages/PanierScreen';

const stack=createNativeStackNavigator();
const mystack=() =>{
    return (
        <NavigationContainer>
            <stack.Navigator initialRouteName='Home'>
               
                <Stack.Screen name="Profile" component={ProfileScreen} />
                <Stack.Screen name="Panier" component={PanierScreen} />
            </stack.Navigator>
        </NavigationContainer>
    )
}
export default mystack;